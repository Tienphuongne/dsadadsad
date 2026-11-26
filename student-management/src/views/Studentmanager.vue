<script setup>
import axios from "axios";
import { reactive, ref } from "vue";
import List from "../components/List.vue";

const listRef = ref(null);
const selectedStudent = ref(null);

const students = reactive({
  name: "",
  age: "",
  email: "",
  image: ""
});

const addStudent = async () => {
  if (!students.name || !students.email || !students.age) {
    alert("Vui lòng nhập đủ thông tin");
    return;
  }
  try {
    const { data } = await axios.post("http://localhost:3000/students", {
      id: String(Date.now()),
      name: students.name,
      age: students.age,
      email: students.email,
      image: students.image
    });

    // Xóa dữ liệu sau khi thêm thành công
    Object.assign(students, {
      name: "",
      age: "",
      email: "",
      image: ""
    });
    alert("Thêm dữ liệu thành công");

    // Cập nhật lại danh sách ở List.vue
    await listRef.value?.loadStudents();

    return data;
  } catch (error) {
    alert(error);
  }
};
</script>

<template>
  <div>
    <h2>Quản lý sinh viên</h2>

    <!-- Form thêm (dùng students & addStudent) -->
    <div id="create-form">
      <input v-model="students.name" type="text" placeholder="Tên" />
      <input v-model="students.age" type="number" placeholder="Tuổi" />
      <input v-model="students.email" type="email" placeholder="Email" />
      <input v-model="students.image" type="text" placeholder="Link ảnh" />
      <button type="button" @click="addStudent">Thêm</button>
    </div>

    <hr />

    <!-- Component danh sách -->
    <List ref="listRef" @select="(item) => (selectedStudent = item)" />

    <hr />

    <!-- Phần chi tiết (gộp từ StudentDetailView) -->
    <div v-if="selectedStudent">
      <h3>Chi tiết sinh viên</h3>
      <p>ID: {{ selectedStudent.id }}</p>
      <p>Tên: {{ selectedStudent.name }}</p>
      <p>Tuổi: {{ selectedStudent.age }}</p>
      <p>Email: {{ selectedStudent.email }}</p>
      <img
        v-if="selectedStudent.image"
        :src="selectedStudent.image"
        :alt="selectedStudent.name"
        width="100"
      />
      <br />
      <button type="button" @click="selectedStudent = null">Đóng</button>
    </div>
  </div>
</template>