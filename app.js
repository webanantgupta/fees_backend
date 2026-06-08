require("dotenv").config();
const express = require("express");
const cors = require("cors");
require("./config/db");
const path = require("path");
const semesterRoutes = require("./routes/semester.Route")
const academicRoutes = require("./routes/academic.Route")
const branchRoutes = require("./routes/branch.Route")
const feesPlanRoutes = require("./routes/feesPlansParent.Route")
const studentDictionaryRouter = require("./routes/studentDictionary.Route")
const recordPaymentRouter = require("./routes/recordPayment.Route")
const loginRouter = require("./routes/login.Route");
const studentRouter = require("./routes/student.Route");
const paymentRouter = require("./routes/payment.Route");
const studentDictionary1Router = require("./routes/studentDictionary1.Route");
const staffRouter = require("./routes/staff.Route");
const organizationRouter = require("./routes/organization.Route")
// const summaryRouter = require("./routes/summary.Route");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

app.use("/api", semesterRoutes);
app.use("/api/academic", academicRoutes);
app.use("/api/branch", branchRoutes);
app.use("/api/feesplan",feesPlanRoutes);
app.use("/api/student", studentDictionaryRouter);
app.use("/api/recordPayment", recordPaymentRouter);
app.use("/api/admin",loginRouter);
app.use("/api/student/bulk", studentRouter);
app.use("/api/payment",paymentRouter);
app.use("/api/dictionary", studentDictionary1Router);
app.use("/api/staff",staffRouter);
app.use("/api/organization",organizationRouter);
// app.use("/api/summary",summaryRouter)

app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// Routes example
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

module.exports = app;