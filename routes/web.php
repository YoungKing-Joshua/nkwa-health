<?php

// Routes are split by audience:
//   site.php     - the public clinic website (no login)
//   staff.php    - the staff system (login required)
//   settings.php - each staff member's own profile / security settings
require __DIR__.'/site.php';
require __DIR__.'/staff.php';
require __DIR__.'/settings.php';
