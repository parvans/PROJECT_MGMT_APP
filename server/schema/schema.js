const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLSchema, GraphQLList, GraphQLNonNull, GraphQLEnumType } = require('graphql');

// Mongoose models
const Project = require('../models/Project.js');
const Client = require('../models/Client.js');

//  Client Type
const ClientType = new GraphQLObjectType({
    name:"Client",
    fields:()=>({
        id:{type: GraphQLID},
        name:{type: GraphQLString},
        email:{type: GraphQLString},
        phone:{type: GraphQLString},
    })
});

// Project Type

const ProjectType = new GraphQLObjectType({
    name:"Project",
    fields:()=>({
        id:{type: GraphQLID}, 
        clientId:{type: GraphQLID}, 
        name:{type: GraphQLString},
        description:{type: GraphQLString},
        status:{type: GraphQLString},
        client:{
            type:ClientType,
            resolve(parent, args){
                return Client.findById(parent.clientId);
            }
        }
    })
});


const RootQuery = new GraphQLObjectType({
    name:'RootQueryType',
    fields:{
        clients:{
            type: GraphQLList(ClientType),
            resolve(parent, args){
                return Client.find();
            }
        },
        client:{
            type: ClientType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args){
                return Client.findById(args.id);
            }
        },

        projects:{
            type: GraphQLList(ProjectType),
            resolve(parent, args){
                return Project.find();
            }
        },
        project:{
            type: ProjectType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args){
                 return Project.findById(args.id);
            }
        }
    }
});


// Mutation

const mutation = new GraphQLObjectType({
    name:'Mutation',
    fields:{

        // add Client
        addClient:{
            type:ClientType,
            args:{
                name:{type:GraphQLNonNull(GraphQLString)},
                email:{type:GraphQLNonNull(GraphQLString)},
                phone:{type:GraphQLNonNull(GraphQLString)},
            },
            resolve(parent, args){
                const client = new Client({
                    name:args.name,
                    email:args.email,
                    phone:args.phone
                });
                return client.save();
            }
        },

        // Delete client

        deleteClient:{
            type:ClientType,
            args:{
                id:{type: GraphQLNonNull(GraphQLID)}
            },
            async resolve(parent, args) {
                await Project.deleteMany({ clientId: args.id });

                return await Client.findByIdAndDelete(args.id);
            }
        },

         // add Project
        addProject:{
            type:ProjectType,
            args:{
                name:{type:GraphQLNonNull(GraphQLString)},
                description:{type:GraphQLNonNull(GraphQLString)},
                status:{
                    type:new GraphQLEnumType({
                        name:'ProjectStaus',
                        values:{
                            'new':{value:'Not Started'},
                            'progress':{value:'In Progress'},
                            'completed':{value:'Completed'}
                        }
                    }),
                    defaultValue:'Not Started'
                },
                clientId:{type:GraphQLNonNull(GraphQLID)}
            },
            resolve(parent, args){
                const client = new Project({
                    name:args.name,
                    description:args.description,
                    status:args.status,
                    clientId:args.clientId
                });
                return client.save();
            }
        },

        // Delete Project

        deleteProject:{
            type:ProjectType,
            args:{
                id:{type: GraphQLNonNull(GraphQLID)}
            },
            resolve(parent, args){
                return Project.findByIdAndDelete(args.id);
            }
        },

        //Update Project

        updateProject:{
            type:ProjectType,
            args:{
                id:{type:GraphQLNonNull(GraphQLID)},
                name:{type:GraphQLString},
                description:{type:GraphQLString},
                status:{
                    type:new GraphQLEnumType({
                        name:'ProjectStausUpdate',
                        values:{
                            'new':{value:'Not Started'},
                            'progress':{value:'In Progress'},
                            'completed':{value:'Completed'}
                        }
                    }),
                }
            },
            resolve(parent, args){
                return Project.findByIdAndUpdate(
                    args.id,
                    {
                        $set:{
                            name:args.name,
                            description:args.description, 
                            status:args.status, 
                        }
                    },
                    {new:true}
                )
            }
        }


    }
})

module.exports = new GraphQLSchema({
    query:RootQuery,
    mutation:mutation
})