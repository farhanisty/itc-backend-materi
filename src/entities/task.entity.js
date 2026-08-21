export class TaskEntity {
  constructor({ id, title, description, status, priority, due_date, updated_at, created_at }) {
    this.id = id;
    this.title = title;
    this.description = description || null;
    this.status = status || 'PENDING';
    this.priority = priority || 'MEDIUM';
    this.due_date = due_date ? new Date(due_date) : null;
    this.updated_at = updated_at ? new Date(updated_at) : new Date();
    this.created_at = created_at ? new Date(created_at) : new Date();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      due_date: this.due_date ? this.due_date.toISOString() : null,
      updated_at: this.updated_at.toISOString(),
      created_at: this.created_at.toISOString()
    };
  }
}
