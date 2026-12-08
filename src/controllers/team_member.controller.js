import { team } from '../models/team_schema.js';
import { team_member } from '../models/team_member_schema.js';
import { user } from '../models/userSchema.js';

export const add_team_member = async(req, res) => {
    try {
        const {team_id: body_team_id, user_id} = req.body ?? {};
        const team_id = req.params.team_id ?? body_team_id;
        if(!team_id || !user_id){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };

        const is_team = await team.findByPk(team_id);
        if(!is_team){
            return res.status(404).json({success: false, message: 'Invalid Team'});
        };

        const is_user = await user.findByPk(user_id);
        if(!is_user){
            return res.status(404).json({success: false, message: 'Invalid User'});
        };

        const existing_membership = await team_member.findOne({where: {team_id, user_id}});
        if(existing_membership){
            return res.status(409).json({success: false, message: 'User is already a team member'});
        };

        await team_member.create({team_id, user_id});
        return res.status(201).json({success: true, message: 'Team Member Added'});
    } catch (error) {
        if(error.name === 'SequelizeUniqueConstraintError'){
            return res.status(409).json({success: false, message: 'User is already a team member'});
        };
        console.error(`Error adding team member ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};

export const get_team_members = async(req, res) => {
    try {
        const {team_id} = req.params;
        if(!team_id){
            return res.status(400).json({success: false, message: 'No team ID'});
        };

        const is_team = await team.findByPk(team_id);
        if(!is_team){
            return res.status(404).json({success: false, message: 'Invalid Team'});
        };

        const members = await team_member.findAll({where: {team_id}});
        return res.status(200).json({success: true, message: 'Fetched team members', data: members});
    } catch (error) {
        console.error(`Error getting team members ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};

export const remove_team_member = async(req, res) => {
    try {
        const {team_id, user_id} = req.params;
        if(!team_id || !user_id){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };

        const deleted_count = await team_member.destroy({where: {team_id, user_id}});
        if(!deleted_count){
            return res.status(404).json({success: false, message: 'Team member not found'});
        };

        return res.status(200).json({success: true, message: 'Team Member Removed'});
    } catch (error) {
        console.error(`Error removing team member ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};
