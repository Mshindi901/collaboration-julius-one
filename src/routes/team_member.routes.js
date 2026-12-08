import express from 'express';
import {
    add_team_member,
    get_team_members,
    remove_team_member
} from '../controllers/team_member.controller.js';

const router = express.Router();

router.post('/teams/add-member', add_team_member);
router.post('/teams/:team_id/members', add_team_member);
router.get('/teams/:team_id/members', get_team_members);
router.delete('/teams/:team_id/members/:user_id', remove_team_member);

export default router;
