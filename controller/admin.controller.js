import conn from "../db.js";
export const adminDashboard = (req, res) =>{
    const statsQuery =
     `SELECT 
      COUNT(*) AS totalUsers,
      SUM(status = 'active') AS activeUsers,
      SUM(role = 'admin') AS totalAdmins
      FROM users
    `;

    conn.query(statsQuery, (err, statsResult)=>{
       if(err) return res.status(500).json({message: "server Error", err: err});

       res.status(200).json({
        message:"Admin dashboard data",
        admin: {
            id: req.user.id,
            role: req.user.role
        },
        stats: statsResult[0] 
       })
    })
}