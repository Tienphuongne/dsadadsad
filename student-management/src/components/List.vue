<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";

const emit = defineEmits(["select"]);

const student = ref([]);

const loadStudents = async () => {
  const { data } = await axios.get("http://localhost:3000/students");
  student.value = data;
};

onMounted(async () => {
  await loadStudents();
});

defineExpose({
  loadStudents
});
</script>

<template>
  <div>
    <h3>Danh sách sinh viên</h3>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Ảnh</th>
          <th>Tên</th>
          <th>Tuổi</th>
          <th>Email</th>
          <th>Chi tiết</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in student" :key="item.id">
          <td>{{ item.id }}</td>
          <td>
            <img v-if="item.image" :src="item.image" :alt="item.name" width="50" />
          </td>
          <td>{{ item.name }}</td>
          <td>{{ item.age }}</td>
          <td>{{ item.email }}</td>
          <td>
            <button type="button" @click="emit('select', item)">Xem</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>