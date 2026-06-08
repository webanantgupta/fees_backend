const xlsx = require("xlsx");
const db = require("../config/db"); // Importing your database pool connection

// Helper function to fetch relational IDs matching Excel raw text strings
const getLookupMaps = async () => {
  try {
    // Modify table and column names here if they differ in your database
    const [branches] = await db.promise().query("SELECT id, branch_name FROM branches");
    const [semesters] = await db.promise().query("SELECT id, semester_name FROM semesters");
    const [academics] = await db.promise().query("SELECT id, session_name FROM academic_sessions");

    return {
      branchMap: Object.fromEntries(branches.map(b => [b.branch_name.toUpperCase().trim(), b.id])),
      semesterMap: Object.fromEntries(semesters.map(s => [s.semester_name.toUpperCase().trim(), s.id])),
      academicMap: Object.fromEntries(academics.map(a => [a.session_name.trim(), a.id]))
    };
  } catch (error) {
    console.error("Failed to fetch lookups from database:", error);
    throw error;
  }
};

exports.bulkUploadStudents = async (req, res) => {
  try {
    // 1. Ensure file exists
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please upload an Excel file." });
    }

    // 2. Fetch lookups to translate text strings to DB foreign keys
    const { branchMap, semesterMap, academicMap } = await getLookupMaps();

    // 3. Parse file buffer using xlsx
    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const excelData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: null });

    const values = [];
    const skippedRows = [];

    // 4. Map rows to match database columns
    for (let i = 0; i < excelData.length; i++) {
      const row = excelData[i];

      const excelBranch = row["Branch"] ? row["Branch"].toUpperCase().trim() : null;
      const excelSemester = row["Semester"] ? row["Semester"].toUpperCase().trim() : null;
      const excelSession = row["Session"] ? row["Session"].toString().trim() : null;

      // Translate text to actual IDs
      const branchId = branchMap[excelBranch] || null;
      const semesterId = semesterMap[excelSemester] || null;
      const academicId = academicMap[excelSession] || null;
      const planId = 54; // Set fallback or use dynamically if needed

      // Validation check: Skip row if any relational mapping fails to avoid DB crashes
      if (!branchId || !semesterId || !academicId) {
        skippedRows.push({
          rowNumber: i + 2, // Excel rows start at index 1 + accounting for header
          studentName: row["Name"],
          reason: `Mapping failed (Branch ID: ${branchId}, Sem ID: ${semesterId}, Academic ID: ${academicId})`
        });
        continue;
      }

      // Format row matching your final students table schema
      values.push([
        row["Name"],             // student_name
        null,                    // roll_no (Leave null or map if column exists)
        row["Guardian"],         // guardian_name
        null,                    // guardian_phone_no
        semesterId,              // semester_id
        academicId,              // academic_id
        branchId,                // branch_id
        planId                   // plan_id
      ]);
    }

    if (values.length === 0) {
      return res.status(400).json({ success: false, message: "No valid data to insert.", skippedRows });
    }

    // 5. Build and execute MySQL bulk insert query 
    const sql = `
      INSERT INTO students 
      (student_name, roll_no, guardian_name, guardian_phone_no, semester_id, academic_id, branch_id, plan_id) 
      VALUES ?
    `;

    db.query(sql, [values], (err, result) => {
      if (err) {
        console.error("MySQL bulk insert execution failed:", err);
        return res.status(500).json({ success: false, message: "Database write error.", error: err.message });
      }

      return res.status(200).json({
        success: true,
        message: `${result.affectedRows} students imported successfully in bulk!`,
        skippedCount: skippedRows.length,
        skippedRows: skippedRows.length > 0 ? skippedRows : undefined
      });
    });

  } catch (error) {
    console.error("Internal controller system error:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
};