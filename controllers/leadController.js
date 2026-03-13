const db = require("../config/db");

exports.createLead = (req, res) => {

  const { name, phone, email, source, status } = req.body;

  const sql = "INSERT INTO leads (name, phone, email, source, status) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, phone, email, source, status], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Lead created successfully" });

  });

};


exports.getLeads = (req, res) => {

  const sql = "SELECT * FROM leads";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};


exports.updateLead = (req, res) => {

  const { id } = req.params;
  const { name, phone, email, source, status } = req.body;

  const sql = "UPDATE leads SET name=?, phone=?, email=?, source=?, status=? WHERE id=?";

  db.query(sql, [name, phone, email, source, status, id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Lead updated successfully" });

  });

};


exports.deleteLead = (req, res) => {

  const { id } = req.params;

  const sql = "DELETE FROM leads WHERE id=?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Lead deleted successfully" });

  });

};