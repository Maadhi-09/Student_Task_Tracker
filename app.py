
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

# Store student tasks
tasks = []
next_id = 1


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# View all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(tasks)


# Add a new task
@app.route("/api/tasks", methods=["POST"])
def add_task():
    global next_id

    data = request.get_json(silent=True) or {}
    task_name = data.get("task", "").strip()

    if not task_name:
        return jsonify({"error": "Task name is required"}), 400

    new_task = {
        "id": next_id,
        "task": task_name,
        "completed": False
    }

    tasks.append(new_task)
    next_id += 1

    return jsonify(new_task), 201


# Mark task as completed
@app.route("/api/tasks/<int:task_id>", methods=["PATCH"])
def complete_task(task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["completed"] = not task["completed"]
            return jsonify(task)

    return jsonify({"error": "Task not found"}), 404


# Delete a task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    for task in tasks:
        if task["id"] == task_id:
            tasks.remove(task)
            return jsonify({"message": "Task deleted successfully"})

    return jsonify({"error": "Task not found"}), 404


# Run application
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
# Student Task Tracker - Automatic Docker Deployment Test
