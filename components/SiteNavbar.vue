<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <NuxtLink to="/" class="navbar-logo">
        <span class="navbar-logo-mark">DR</span>
        <span class="navbar-logo-text">DataRecovery<span>.Directory</span></span>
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
