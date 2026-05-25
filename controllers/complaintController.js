const ComplaintModel = require('../models/complaintModel');

const allowedStatuses = ['Pending', 'In Progress', 'Resolved'];

function validateComplaintPayload(data) {
  const { name, email, category, title, description, priority } = data;
  if (!name || !email || !category || !title || !description || !priority) {
    return 'All complaint fields are required.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Enter a valid email address.';
  }

  return null;
}

exports.createComplaint = async (req, res) => {
  const error = validateComplaintPayload(req.body);
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  try {
    const newComplaint = await ComplaintModel.create(req.body);
    return res.status(201).json({ success: true, message: 'Complaint submitted', data: newComplaint });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to save complaint', error: err.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    const complaints = await ComplaintModel.getAll();
    const stats = {
      total: complaints.length,
      pending: complaints.filter((item) => item.status === 'Pending').length,
      resolved: complaints.filter((item) => item.status === 'Resolved').length
    };
    return res.status(200).json({ success: true, data: complaints, stats });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to fetch complaints', error: err.message });
  }
};

exports.getPublicSummary = async (req, res) => {
  try {
    const complaints = await ComplaintModel.getAll();
    return res.status(200).json({ success: true, data: { total: complaints.length } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to load summary', error: err.message });
  }
};

exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await ComplaintModel.getById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    return res.status(200).json({ success: true, data: complaint });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to fetch complaint', error: err.message });
  }
};

exports.updateComplaint = async (req, res) => {
  const updatedFields = req.body;
  if (updatedFields.status && !allowedStatuses.includes(updatedFields.status)) {
    return res.status(400).json({ success: false, message: 'Invalid status value.' });
  }

  try {
    const complaint = await ComplaintModel.updateById(req.params.id, updatedFields);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    return res.status(200).json({ success: true, message: 'Complaint updated', data: complaint });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to update complaint', error: err.message });
  }
};

exports.deleteComplaint = async (req, res) => {
  try {
    const deleted = await ComplaintModel.deleteById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    return res.status(200).json({ success: true, message: 'Complaint deleted' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Unable to delete complaint', error: err.message });
  }
};
