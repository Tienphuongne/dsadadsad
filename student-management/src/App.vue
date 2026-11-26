<template>
  <div class="container">
    <header class="app-header">
      <div class="brand">
        <span class="brand-icon">SV</span>
        <h1>Quản lý sinh viên haha</h1>
      </div>
      <nav class="nav">
        <router-link to="/" active-class="active">Danh sách</router-link>
        <router-link to="/#create-form">Thêm sinh viên</router-link>
      </nav>
    </header>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>