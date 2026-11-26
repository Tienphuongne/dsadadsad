<template>
  <div class="container">
    <header class="app-header">
      <div class="brand">
        <span class="brand-icon">SV</span>
        <h1>Quản lý sinh viên haha</h1>
      </div>
      <nav class="nav">
        <router-link to="/students" active-class="active">Danh sách</router-link>
        <router-link to="/students/create" active-class="active">Thêm sinh viên</router-link>
      </nav>
    </header>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.container {
  max-width: 1080px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 32px 24px 56px;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
  padding: 18px 20px;
  background: var(--card);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 18px;
  box-shadow: 0 12px 35px rgba(51, 65, 85, 0.08);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand h1 {
  margin: 0;
  color: #1e293b;
  font-size: 22px;
  font-weight: 750;
}

.brand-icon {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  color: white;
  background: linear-gradient(135deg, #6366f1, #4338ca);
  border-radius: 12px;
  font-size: 13px;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.24);
}

.nav {
  display: flex;
  gap: 8px;
}

.nav a {
  padding: 9px 14px;
  color: #475569;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  transition: 0.2s ease;
}

.nav a:hover,
.nav a.active {
  color: #4338ca;
  background: #eef2ff;
}

.content {
  padding: 28px;
  background: var(--card);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 20px;
  box-shadow: 0 18px 45px rgba(51, 65, 85, 0.09);
}

@media (max-width: 640px) {
  .container {
    padding: 16px 12px 32px;
  }

  .app-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .nav {
    width: 100%;
  }

  .nav a {
    flex: 1;
    text-align: center;
  }

  .content {
    padding: 20px 16px;
  }
}
</style>