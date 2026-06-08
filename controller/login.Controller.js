const LoginSchema = require("../models/login.Schema");




// exports.createLogin = (req,res) =>{
//     try {
//         const {user_name,password_key} = req.body;
//         if (!user_name || !password_key) {
//         return res.status(400).json({success: false, message: "Please enter both Staff ID and Security Key." });
//         }

//         LoginSchema.verify({ user_name, password_key }, (err, results) => {
//             if (err) {
//                 return res.status(500).json({ success: false, message: "Database query error.", error: err.message });
//             }
//         });



//         if (results && results.length > 0) {
//                 // Login Success
//                 return res.status(200).json({
//                     success: true,
//                     message: "Access Granted. Redirecting to dashboard...",
//                     admin: {id: results[0].id,user_name: results[0].user_name}});
//             } else {
//                 // Login Failed (Incorrect credentials)
//                 return res.status(401).json({success: false,message: "Invalid Staff ID or Security Key."});
//             }
        
//     } catch (error) {
//         return res.status(500).json({message:"Server Error", error:error.message, success:false});
//     }
// }


exports.createLogin = (req, res) => {
    try {
        const { user_name, password_key } = req.body;
        
        if (!user_name || !password_key) {
            return res.status(400).json({ success: false, message: "Please enter both Staff ID and Security Key." });
        }

        // The logic MUST stay inside the callback function below
        LoginSchema.verify({ user_name, password_key }, (err, results) => {
            if (err) {
                return res.status(500).json({ success: false, message: "Database query error.", error: err.message });
            }

            // Move the check INSIDE here
            if (results && results.length > 0) {
                // Login Success
                return res.status(200).json({
                    success: true,
                    message: "Access Granted.",
                    admin: { id: results[0].id, user_name: results[0].user_name }
                });
            } else {
                // Login Failed
                return res.status(401).json({ success: false, message: "Invalid Staff ID or Security Key." });
            }
        });

    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message, success: false });
    }
};