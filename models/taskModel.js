const mongoose = require("mongoose");

const taskSchema = mongoose.Schema(
    {
       user_id: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        title: {
            type: String,
            required: [true, "Please add a task title"],
        },
        description: {
            type: String,
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "done"],
            default: "pending",
        },
        dueDate: {
            type: Date,
        },
    }
,{ timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);