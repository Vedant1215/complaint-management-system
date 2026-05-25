const fs = require('fs');
const path = require('path');

const storagePath = path.join(__dirname, '..', 'database', 'complaints.json');

function loadData() {
  try {
    const raw = fs.readFileSync(storagePath, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    return [];
  }
}

function saveData(data) {
  fs.writeFileSync(storagePath, JSON.stringify(data, null, 2), 'utf-8');
}

function generateId() {
  const timestamp = Date.now();
  const randomPart = Math.floor(Math.random() * 9000) + 1000;
  return `C-${timestamp}-${randomPart}`;
}

module.exports = {
  getAll: async () => {
    return loadData();
  },

  getById: async (id) => {
    const records = loadData();
    return records.find((item) => item.id === id);
  },

  create: async (payload) => {
    const records = loadData();
    const newComplaint = {
      id: generateId(),
      name: payload.name,
      email: payload.email,
      category: payload.category,
      priority: payload.priority,
      title: payload.title,
      description: payload.description,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    records.unshift(newComplaint);
    saveData(records);
    return newComplaint;
  },

  updateById: async (id, updates) => {
    const records = loadData();
    const index = records.findIndex((item) => item.id === id);
    if (index === -1) {
      return null;
    }
    const current = records[index];
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    records[index] = updated;
    saveData(records);
    return updated;
  },

  deleteById: async (id) => {
    const records = loadData();
    const newRecords = records.filter((item) => item.id !== id);
    if (newRecords.length === records.length) {
      return false;
    }
    saveData(newRecords);
    return true;
  }
};
