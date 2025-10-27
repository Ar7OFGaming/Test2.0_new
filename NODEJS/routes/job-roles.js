const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../config/jwt');
const jobRoleRepository = require('../repositories/JobRoleRepository');
const profileRepository = require('../repositories/ProfileRepository');

// GET relevant job roles for the current authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Find the user's profile to determine their company
    const profile = await profileRepository.findByUserId(userId);
    const companyId = profile ? profile.companyId : null;

    // Fetch job roles that are either for the user's company or global (no company)
    const jobRoles = await jobRoleRepository.findForCompanyOrGlobal(companyId);

    res.json(jobRoles.map(role => role.toDto()));
  } catch (error) {
    console.error('Error fetching relevant job roles:', error);
    res.status(500).json({ error: 'Failed to fetch job roles' });
  }
});

module.exports = router;
