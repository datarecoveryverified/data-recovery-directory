<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-wrap">
            <img src="/logo.jpg" alt="DataRecoveryVerified" class="footer-logo-img" />
          </div>
          <p class="footer-desc">
            The trusted directory for verified data recovery specialists nationwide.
            We help consumers and businesses find certified labs — and hold those that fall short accountable.
          </p>
          <div style="margin-top: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
            <span class="badge badge-lab">Data Recovery Lab</span>
            <span class="badge badge-repair">Computer Repair + DR</span>
            <span class="badge badge-it">IT Pro + DR</span>
          </div>
        </div>
        <div class="footer-col">
          <h4>Directory</h4>
          <ul>
            <li><NuxtLink to="/search">Search Labs</NuxtLink></li>
            <li><a href="#">By State</a></li>
            <li><a href="#">By Device Type</a></li>
            <li><a href="#">Certified Labs</a></li>
            <li><a href="#">Premium Listings</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>For Businesses</h4>
          <ul>
            <li><a href="#">Claim Your Listing</a></li>
            <li><a href="#">Upgrade to Premium</a></li>
            <li><a href="#">Verification Process</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Business Login</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">How Data Recovery Works</a></li>
            <li><a href="#">What to Look For in a Lab</a></li>
            <li><a href="#">Red Flags to Avoid</a></li>
            <li><a href="#">File a Report</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} DataRecoveryVerified. All rights reserved.</span>
        <span>Privacy Policy · Terms of Service · Editorial Policy</span>
      </div>
    </div>
  </footer>
</template>
