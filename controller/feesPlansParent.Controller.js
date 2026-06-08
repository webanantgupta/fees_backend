// const FeesPlansParent = require("../models/feesPlansParent.Schema");
// const FeesPlansChild = require("../models/feesPlansChild.Schema");



// const db = require("../config/db");

// exports.createFeesPlan = (req, res) => {
//   const { plan_name, installment_frequency, children } = req.body;

//   if (!plan_name || !installment_frequency || !Array.isArray(children) || children.length === 0) {
//     return res.status(400).json({
//       message: "All fields are required",
//       success: false
//     });
//   }

//   db.beginTransaction(err => {
//     if (err) {
//       return res.status(500).json({ message: err.message });
//     }

//     const parentSql = `INSERT INTO fees_plans (plan_name, installment_frequency) VALUES (?, ?)`;

//     db.query(parentSql, [plan_name, installment_frequency], (parentErr, parentResult) => {
//       if (parentErr) {
//         return db.rollback(() => {
//           res.status(500).json({ message: parentErr.message });
//         });
//       }

//       const planId = parentResult.insertId;

//       const values = children.map(i => [
//         i.fee_head,
//         i.amount,
//         planId
//       ]);

//       const childSql = `
//         INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id)
//         VALUES ?
//       `;
//       db.query(childSql, [values], (childErr) => {
//         if (childErr) {
//           return db.rollback(() => {
//             res.status(500).json({ message: childErr.message });
//           });
//         }
//         db.commit(err => {
//           if (err) {
//             return db.rollback(() => {
//               res.status(500).json({ message: err.message });
//             });
//           }
//           res.status(201).json({
//             message: "Fees plan created successfully",
//             success: true
//           });
//         });
//       });
//     });
//   });
// };





// exports.getAllFeesPlans = (req, res) => {
//   const parentSql = `SELECT * FROM fees_plans`;
//   const childSql = `SELECT * FROM fees_plans_child`;

//   db.query(parentSql, (parentErr, parents) => {
//     if (parentErr) {
//       return res.status(500).json({ message: parentErr.message });
//     }

//     db.query(childSql, (childErr, children) => {
//       if (childErr) {
//         return res.status(500).json({ message: childErr.message });
//       }

//       const formatted = parents.map(parent => {
//         const heads = children
//           .filter(child => child.fees_plan_id === parent.id)
//           .map(child => ({
//             id: child.id,
//             name: child.fee_head,
//             amount: Number(child.amount)
//           }));

//         const total = heads.reduce(
//           (sum, h) => sum + Number(h.amount),
//           0
//         );

//         return {
//           id: parent.id,
//           name: parent.plan_name,
//           frequency: parent.installment_frequency,
//           total_amount: total,
//           heads
//         };
//       });

//       res.status(200).json(formatted);
//     });
//   });
// };



// exports.getFeesPlanById = (req,res) =>{
//     try {
//         const {id} = req.params;

//         if(!id){
//             return res.status(400).json({message: "ID is required", success:false})                            
//         }
// FeesPlansParent.getbyid(id, (err, result)=>{
//     if(err){
//         return res.status(500).json({message: "Database error", error:err.message, success:false})
//     }

//      if (result.length === 0) {
//         return res.status(404).json({message: "Fees Plan not found", success: false});
//       }
//        const parent = result[0];
//        FeesPlansChild.getbyid(id, (childErr, childResult)=>{
//         if(childErr){
//             return res.status(500).json({message: "Database error", error:childErr.message, success:false})
//         }

//         const combineData = {
//             id:parent.id,
//             plan_name: parent.plan_name,
//             installment_frequency: parent.installment_frequency,
//             children: childResult
//         }

//         return res.status(200).json({message: "Fees Plan retrieved successfully", success:true, data:combineData})
//        })
// })


//     } catch (error) {
//         return res.status(500).json({message: "Server error", error:error.message, success:false})

//     }
// }




// exports.updateFeesPlanById = (req, res) => {
//   const { id } = req.params;
//   const { plan_name, installment_frequency, children } = req.body;

//   if (
//     !id ||
//     !plan_name ||
//     !installment_frequency ||
//     !Array.isArray(children) ||
//     children.length === 0
//   ) {
//     return res.status(400).json({
//       message: "All fields are required",
//       success: false,
//     });
//   }

//   db.beginTransaction((err) => {
//     if (err) return res.status(500).json({ message: err.message });

//     const updateParentSql =
//       "UPDATE fees_plans SET plan_name = ?, installment_frequency = ? WHERE id = ?";

//     db.query(updateParentSql, [plan_name, installment_frequency, id], (parentErr) => {
//       if (parentErr) {
//         return db.rollback(() => {
//           res.status(500).json({ message: parentErr.message });
//         });
//       }

//       const deleteSql =
//         "DELETE FROM fees_plans_child WHERE fees_plan_id = ?";

//       db.query(deleteSql, [id], (deleteErr) => {
//         if (deleteErr) {
//           return db.rollback(() => {
//             res.status(500).json({ message: deleteErr.message });
//           });
//         }

//         const values = children.map((i) => [
//           i.fee_head,
//           i.amount,
//           id,
//         ]);

//         const insertSql =
//           "INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id) VALUES ?";

//         db.query(insertSql, [values], (childErr) => {
//           if (childErr) {
//             return db.rollback(() => {
//               res.status(500).json({ message: childErr.message });
//             });
//           }

//           db.commit((err) => {
//             if (err) {
//               return db.rollback(() => {
//                 res.status(500).json({ message: err.message });
//               });
//             }

//             res.status(200).json({
//               message: "Fees plan updated successfully",
//               success: true,
//             });
//           });
//         });
//       });
//     });
//   });
// };

// exports.deleteFeesPlanById = (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!id) {
//       return res.status(400).json({ message: "ID is required", success: false });
//     }

//     const currentTime = new Date().toISOString().slice(0, 19).replace('T', ' ');

//     // Professional Solution: Update timestamps instead of purging rows
//     const softDeleteParentSql = `UPDATE fees_plans SET deleted_at = ? WHERE id = ? AND deleted_at IS NULL`;

//     db.query(softDeleteParentSql, [currentTime, id], (err, result) => {
//       if (err) {
//         return res.status(500).json({ 
//           message: "Database error during archiving", 
//           error: err.message, 
//           success: false 
//         });
//       }

//       if (result.affectedRows === 0) {
//         return res.status(404).json({ 
//           message: "Fees Plan not found or already archived", 
//           success: false 
//         });
//       }

//       // Simultaneously soft-delete the child records for clean bookkeeping
//       const softDeleteChildrenSql = `UPDATE fees_plans_child SET deleted_at = ? WHERE fees_plan_id = ?`;
//       db.query(softDeleteChildrenSql, [currentTime, id], (childErr) => {
//         if (childErr) {
//           console.error("Non-blocking warning: Failed to mark child heads as deleted:", childErr.message);
//         }

//         return res.status(200).json({
//           message: "Fees plan successfully archived. Existing student billing historical records preserved.",
//           success: true
//         });
//       });
//     });

//   } catch (error) {
//     return res.status(500).json({ message: "Server error", error: error.message, success: false });
//   }
// };

// // exports.deleteFeesPlanById = (req, res) => {


// //   try {
// //     const { id } = req.params;
// //     if (!id) {
// //       return res.status(400).json({ message: "ID is required", success: false });
// //     }

// //     // Start a transaction to ensure database integrity
// //     db.beginTransaction((transactionErr) => {
// //       if (transactionErr) {
// //         return res.status(500).json({ message: "Transaction Error", error: transactionErr.message, success: false });
// //       }

// //       // Step 1: Delete all dependent children records from fees_plans_child first
// //       const deleteChildrenSql = `DELETE FROM fees_plans_child WHERE fees_plan_id = ?`;
// //       db.query(deleteChildrenSql, [id], (childErr) => {
// //         if (childErr) {
// //           return db.rollback(() => {
// //             res.status(500).json({ message: "Failed to delete child records", error: childErr.message, success: false });
// //           });
// //         }

// //         // Step 2: Now that child records are cleared, delete the parent record safely
// //         const deleteParentSql = `DELETE FROM fees_plans WHERE id = ?`;
// //         db.query(deleteParentSql, [id], (parentErr, result) => {
// //           if (parentErr) {
// //             return db.rollback(() => {
// //               res.status(500).json({ message: "Failed to delete parent plan", error: parentErr.message, success: false });
// //             });
// //           }

// //           // Step 3: Check if a row was actually deleted
// //           if (result.affectedRows === 0) {
// //             return db.rollback(() => {
// //               res.status(404).json({ message: "Fees Plan not found", success: false });
// //             });
// //           }

// //           // Commit transaction changes to the database
// //           db.commit((commitErr) => {
// //             if (commitErr) {
// //               return db.rollback(() => {
// //                 res.status(500).json({ message: "Commit Error", error: commitErr.message, success: false });
// //               });
// //             }

// //             return res.status(200).json({
// //               message: "Fees plan and its associated heads deleted successfully",
// //               success: true
// //             });
// //           });
// //         });
// //       });
// //     });

// //   } catch (error) {
// //     return res.status(500).json({ message: "Server error", error: error.message, success: false });
// //   }
// // };



const FeesPlansParent = require("../models/feesPlansParent.Schema");
const FeesPlansChild = require("../models/feesPlansChild.Schema");
const db = require("../config/db");

// 1. Create a Fees Plan (Unchanged)
exports.createFeesPlan = (req, res) => {
  const { plan_name, installment_frequency, children } = req.body;

  if (!plan_name || !installment_frequency || !Array.isArray(children) || children.length === 0) {
    return res.status(400).json({
      message: "All fields are required",
      success: false
    });
  }

  db.beginTransaction(err => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    const parentSql = `INSERT INTO fees_plans (plan_name, installment_frequency) VALUES (?, ?)`;

    db.query(parentSql, [plan_name, installment_frequency], (parentErr, parentResult) => {
      if (parentErr) {
        return db.rollback(() => {
          res.status(500).json({ message: parentErr.message });
        });
      }

      const planId = parentResult.insertId;

      const values = children.map(i => [
        i.fee_head,
        i.amount,
        planId
      ]);

      const childSql = `INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id) VALUES ?`;
      db.query(childSql, [values], (childErr) => {
        if (childErr) {
          return db.rollback(() => {
            res.status(500).json({ message: childErr.message });
          });
        }
        db.commit(err => {
          if (err) {
            return db.rollback(() => {
              res.status(500).json({ message: err.message });
            });
          }
          res.status(201).json({
            message: "Fees plan created successfully",
            success: true
          });
        });
      });
    });
  });
};

// 2. Get All Active Fees Plans
exports.getAllFeesPlans = (req, res) => {
  // PROFESSIONAL UPDATE: Filter out soft-deleted records
  const parentSql = `SELECT * FROM fees_plans WHERE deleted_at IS NULL`;
  const childSql = `SELECT * FROM fees_plans_child WHERE deleted_at IS NULL`;

  db.query(parentSql, (parentErr, parents) => {
    if (parentErr) {
      return res.status(500).json({ message: parentErr.message });
    }

    db.query(childSql, (childErr, children) => {
      if (childErr) {
        return res.status(500).json({ message: childErr.message });
      }

      const formatted = parents.map(parent => {
        const heads = children
          .filter(child => child.fees_plan_id === parent.id)
          .map(child => ({
            id: child.id,
            name: child.fee_head,
            amount: Number(child.amount)
          }));

        const total = heads.reduce(
          (sum, h) => sum + Number(h.amount),
          0
        );

        return {
          id: parent.id,
          name: parent.plan_name,
          frequency: parent.installment_frequency,
          total_amount: total,
          heads
        };
      });

      res.status(200).json(formatted);
    });
  });
};

// 3. Get Active Fees Plan By ID
exports.getFeesPlanById = (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID is required", success: false });
    }
    
    FeesPlansParent.getbyid(id, (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Database error", error: err.message, success: false });
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "Fees Plan not found or archived", success: false });
      }
      
      const parent = result[0];
      FeesPlansChild.getbyid(id, (childErr, childResult) => {
        if (childErr) {
          return res.status(500).json({ message: "Database error", error: childErr.message, success: false });
        }

        const combineData = {
          id: parent.id,
          plan_name: parent.plan_name,
          installment_frequency: parent.installment_frequency,
          children: childResult
        };

        return res.status(200).json({ message: "Fees Plan retrieved successfully", success: true, data: combineData });
      });
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message, success: false });
  }
};

// 4. Update Fees Plan By ID (Unchanged)
exports.updateFeesPlanById = (req, res) => {
  const { id } = req.params;
  const { plan_name, installment_frequency, children } = req.body;

  if (!id || !plan_name || !installment_frequency || !Array.isArray(children) || children.length === 0) {
    return res.status(400).json({
      message: "All fields are required",
      success: false,
    });
  }

  db.beginTransaction((err) => {
    if (err) return res.status(500).json({ message: err.message });

    const updateParentSql = "UPDATE fees_plans SET plan_name = ?, installment_frequency = ? WHERE id = ? AND deleted_at IS NULL";

    db.query(updateParentSql, [plan_name, installment_frequency, id], (parentErr) => {
      if (parentErr) {
        return db.rollback(() => {
          res.status(500).json({ message: parentErr.message });
        });
      }

      // Hard clear out previous live children elements to rewrite structural modifications cleanly
      const deleteSql = "DELETE FROM fees_plans_child WHERE fees_plan_id = ?";

      db.query(deleteSql, [id], (deleteErr) => {
        if (deleteErr) {
          return db.rollback(() => {
            res.status(500).json({ message: deleteErr.message });
          });
        }

        const values = children.map((i) => [i.fee_head, i.amount, id]);
        const insertSql = "INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id) VALUES ?";

        db.query(insertSql, [values], (childErr) => {
          if (childErr) {
            return db.rollback(() => {
              res.status(500).json({ message: childErr.message });
            });
          }

          db.commit((err) => {
            if (err) {
              return db.rollback(() => {
                res.status(500).json({ message: err.message });
              });
            }

            res.status(200).json({
              message: "Fees plan updated successfully",
              success: true,
            });
          });
        });
      });
    });
  });
};

// 5. Soft-Delete (Archive) Fees Plan By ID
// exports.deleteFeesPlanById = (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!id) {
//       return res.status(400).json({ message: "ID is required", success: false });
//     }

//     // Format current date matching MySQL's traditional DATETIME structure
//     const currentTime = new Date().toISOString().slice(0, 19).replace('T', ' ');

//     // PROFESSIONAL UPDATE: Soft delete parent via update
//     const softDeleteParentSql = `UPDATE fees_plans SET deleted_at = ? WHERE id = ? AND deleted_at IS NULL`;

//     db.query(softDeleteParentSql, [currentTime, id], (err, result) => {
//       if (err) {
//         return res.status(500).json({ 
//           message: "Database error during archiving", 
//           error: err.message, 
//           success: false 
//         });
//       }

//       if (result.affectedRows === 0) {
//         return res.status(404).json({ 
//           message: "Fees Plan not found or already archived", 
//           success: false 
//         });
//       }

//       // Soft delete child records for clean tracking
//       const softDeleteChildrenSql = `UPDATE fees_plans_child SET deleted_at = ? WHERE fees_plan_id = ?`;
//       db.query(softDeleteChildrenSql, [currentTime, id], (childErr) => {
//         if (childErr) {
//           console.error("Warning: Failed to mark child heads as deleted:", childErr.message);
//         }

//         return res.status(200).json({
//           message: "Fees plan successfully archived. Historical reference data safe.",
//           success: true
//         });
//       });
//     });

//   } catch (error) {
//     return res.status(500).json({ message: "Server error", error: error.message, success: false });
//   }
// };


exports.deleteFeesPlanById = (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "ID is required"
    });
  }

  const sql = `
    UPDATE fees_plans
    SET deleted_at = NOW()
    WHERE id = ? AND deleted_at IS NULL
  `;

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Fee plan not found"
      });
    }

    // soft delete child rows
    const childSql = `
      UPDATE fees_plans_child
      SET deleted_at = NOW()
      WHERE fees_plan_id = ?
    `;

    db.query(childSql, [id], (childErr) => {

      if (childErr) {
        console.log(childErr);
      }

      return res.status(200).json({
        success: true,
        message: "Fee plan deleted successfully"
      });

    });

  });
};