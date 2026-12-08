import { team } from '../models/team_schema.js';
import { user } from '../models/userSchema.js';

//CREATE, READ, UPDATE AND DELETE
export const add_team = async(req, res) => {
    try {
        const {team_name, team_description} = req.body;
        if(!team_name || !team_description){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const user_id = req.user?.id;
        if(!user_id){
            return res.status(400).json({success: false, message: 'Please Login'});
        };
        //verify user
        const is_user = await user.findByPk(user_id);
        if(!is_user){
            return res.status(404).json({success: false, message: 'Invalid User'});
        };
        await team.create({users_id: user_id, team_name, team_description});
        return res.status(201).json({success: true, message: "Team Added"});
    } catch (error) {
        console.error(`Error adding team ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};
export const get_team = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'No team ID'})
        };
        const team_record = await team.findByPk(id);
        if(!team_record){
            return res.status(400).json({success: false, message: 'Invalid team'})
        };
        return res.status(200).json({success: true, message: 'Fetched team', data: team_record});
    } catch (error) {
        console.error(`Error getting team ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};
export const update_team = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'No team ID'});
        };
        const {team_name, team_description} = req.body;
        const team_record = await team.findByPk(id);
        if(!team_record){
            return res.status(404).json({success: false, message: 'No team found'});
        };
        const updated_team = await team_record.update({team_name, team_description});
        if(!updated_team){
            return res.status(500).json({success: false, message: 'Failed to update team'});
        };
        return res.status(200).json({success: true, message: 'updated Successfully'});
    } catch (error) {
        console.error(`Error updating team ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};
export const delete_team = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'No team ID'});
        };
        const team_record = await team.findByPk(id);
        if(!team_record){
            return res.status(404).json({success: false, message: 'No team found'});
        };
        const deleted_team = await team_record.destroy();
        if(!deleted_team){
            return res.status(500).json({success: false, message: 'Failed to delete team'});
        };
        return res.status(200).json({success: true, message: 'Deleted Successfully'});
    } catch (error) {
        console.error(`Error deleting team ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    };
};

