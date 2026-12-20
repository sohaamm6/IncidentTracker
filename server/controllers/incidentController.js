
const mongoose = require('mongoose');
const Incident = require('../models/Incident');
const User = require('../models/User');

// Create a new incident
const createIncident = async (req, res) => {
  try {
    const { title, description, severity } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: 'Title and description are required',
      });
    }

    const incident = await Incident.create({
      title,
      description,
      severity: severity || 'Medium',
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: 'Incident created successfully',
      incident,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create incident',
    });
  }
};

// Get all incidents
const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: incidents.length,
      incidents,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch incidents',
    });
  }
};

// Get one incident by ID
const getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email');

    if (!incident) {
      return res.status(404).json({
        message: 'Incident not found',
      });
    }

    res.status(200).json({ incident });
  } catch (error) {
    res.status(400).json({
      message: 'Invalid incident ID',
    });
  }
};

// Update an incident
const updateIncident = async (req, res) => {
  try {
    const allowedFields = [
      'title',
      'description',
      'severity',
      'status',
      'assignedTo',
      'resolutionNotes',
      'postMortemNotes',
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Validate assigned user
    if (updates.assignedTo) {
      if (!mongoose.Types.ObjectId.isValid(updates.assignedTo)) {
        return res.status(400).json({
          message: 'Invalid user ID',
        });
      }

      const assignedUser = await User.findById(updates.assignedTo);

      if (!assignedUser) {
        return res.status(404).json({
          message: 'Assigned user not found',
        });
      }
    }

    // Handle resolution date
    if (updates.status === 'Resolved') {
      updates.resolvedAt = new Date();
    } else if (updates.status) {
      updates.resolvedAt = null;
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email');

    if (!incident) {
      return res.status(404).json({
        message: 'Incident not found',
      });
    }

    res.status(200).json({
      message: 'Incident updated successfully',
      incident,
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to update incident',
    });
  }
};

// Delete an incident
const deleteIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);

    if (!incident) {
      return res.status(404).json({
        message: 'Incident not found',
      });
    }

    res.status(200).json({
      message: 'Incident deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      message: 'Invalid incident ID',
    });
  }
};

module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
};
