<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <NuxtLink to="/" class="navbar-logo">
        <img src="/logo.jpg" alt="DataRecoveryVerified — Trusted Data Recovery Experts" class="navbar-logo-img" />
      </NuxtLink>
      <ul class="navbar-nav">
        <li><NuxtLink to="/search">Find a Lab</NuxtLink></li>
        <li><a href="#">For Businesses</a></li>
        <li><a href="#">Certifications</a></li>
        <li><a href="#">About</a></li>
        <li><NuxtLink to="/admin" class="nav-cta">Moderator Panel</NuxtLink></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: #0F1B2D;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}
.navbar-logo { display: flex; align-items: center; }
.navbar-logo-img {
  height: 48px;
  width: auto;
  object-fit: contain;
  /* Slight brightness boost so it reads well on dark bg */
  filter: brightness(1.08);
}
.navbar-nav {
  display: flex;
  align-items: center;
  gap: 28px;
  list-style: none;
}
.navbar-nav a {
  color: rgba(255,255,255,0.75);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s;
  text-decoration: none;
}
.navbar-nav a:hover { color: white; }
.navbar-nav .nav-cta {
  background: #2563EB;
  color: white !important;
  padding: 9px 18px;
  border-radius: 8px;
  font-weight: 600;
  transition: background 0.2s;
}
.navbar-nav .nav-cta:hover { background: #1D4ED8; }
@media (max-width: 768px) {
  .navbar-nav { display: none; }
  .navbar-logo-img { height: 40px; }
}
</style>
