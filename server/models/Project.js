const { default: mongoose } = require("mongoose");

const ProjectSchema = new mongoose.Schema({
    clientId:mongoose.model,
    name:{
        type:String
    },
    description:{
        type:String
    },
    status:{
        type:String,
        enum:["Not Started", "In Progress", "Completed"]
    },
    clientId:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:'Client'

    },
})

module.exports = mongoose.model('Project', ProjectSchema);