<script setup>
import { ref, onMounted } from 'vue';

const API_URL = 'http://localhost:3000/supplies';

const supplies = ref([]);
const loading = ref(false);
const statusMessage = ref('');
const editingId = ref(null);

const form = ref({
  name: '',
  category: '',
  quantity: 0,
  low_stock_rule: 5,
});

// 1. READ ALL (GET)
const fetchSupplies = async () => {
  loading.value = true;
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (!res.ok) {
      supplies.value = [];
      statusMessage.value = data.error || 'No supplies found';
      return;
    }

    supplies.value = data.data;
  } catch (err) {
    statusMessage.value = 'Error connecting to server';
  } finally {
    loading.value = false;
  }
};

// 2. CREATE (POST) & UPDATE (PUT)
const handleSubmit = async () => {
  const isEditing = editingId.value !== null;
  const url = isEditing ? `${API_URL}/${editingId.value}` : API_URL;
  const method = isEditing ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value),
    });
    const data = await res.json();

    if (!res.ok) {
      statusMessage.value = `Error: ${data.error}`;
      return;
    }

    statusMessage.value = data.message;
    resetForm();
    await fetchSupplies();
  } catch (err) {
    statusMessage.value = 'Request failed. Check server connection.';
  }
};

// Populate form for editing
const startEdit = (item) => {
  editingId.value = item.id;
  form.value = {
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    low_stock_rule: item.low_stock_rule,
  };
};

const resetForm = () => {
  editingId.value = null;
  form.value = {
    name: '',
    category: '',
    quantity: 0,
    low_stock_rule: 5,
  };
};

// 3. DELETE (DELETE)
const deleteSupply = async (id) => {
  if (!confirm(`Delete supply #${id}?`)) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await res.json();

    if (!res.ok) {
      statusMessage.value = `Error: ${data.error}`;
      return;
    }

    statusMessage.value = data.message;
    await fetchSupplies();
  } catch (err) {
    statusMessage.value = 'Delete failed.';
  }
};

onMounted(fetchSupplies);
</script>

<template>
  <div>
    <h1>Office Supplies Manager</h1>

    <!-- CREATE / EDIT FORM -->
    <h2>{{ editingId ? `Edit Supply #${editingId}` : 'Add Supply' }}</h2>
    <form @submit.prevent="handleSubmit">
      <div>
        <label>Name: <input v-model.trim="form.name" type="text" required /></label>
      </div>
      <div>
        <label>Category: <input v-model.trim="form.category" type="text" required /></label>
      </div>
      <div>
        <label>Quantity: <input v-model.number="form.quantity" type="number" min="0" required /></label>
      </div>
      <div>
        <label>Low Stock Rule: <input v-model.number="form.low_stock_rule" type="number" min="0" required /></label>
      </div>

      <button type="submit">{{ editingId ? 'Update Supply' : 'Add Supply' }}</button>
      <button v-if="editingId" type="button" @click="resetForm">Cancel Edit</button>
    </form>

    <p v-if="statusMessage">{{ statusMessage }}</p>

    <hr />

    <!-- READ TABLE -->
    <h2>Supplies List</h2>
    <button @click="fetchSupplies">Refresh</button>

    <p v-if="loading">Loading...</p>
    <p v-else-if="supplies.length === 0">No supplies available.</p>

    <table v-else border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Low Stock Rule</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in supplies" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.category }}</td>
          <td>{{ item.quantity }}</td>
          <td>{{ item.low_stock_rule }}</td>
          <td>{{ item.quantity <= item.low_stock_rule ? 'LOW STOCK' : 'OK' }}</td>
          <td>
            <button @click="startEdit(item)">Edit</button>
            <button @click="deleteSupply(item.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>