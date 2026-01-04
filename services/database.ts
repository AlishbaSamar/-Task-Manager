import * as LegacyFileSystem from 'expo-file-system/legacy';
import type { SQLiteDatabase } from 'expo-sqlite';
import * as SQLite from 'expo-sqlite';
import { Task } from '../types/task';

const db = SQLite.openDatabaseSync('smartTaskManager.db');

export const initDatabase = async (db: SQLiteDatabase) => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        dueDate TEXT,
        priority TEXT DEFAULT 'medium',
        completed INTEGER DEFAULT 0,
        imagePath TEXT
      );
    `);
    console.log('✅ Table "tasks" is ready!');
  } catch (error) {
    console.log('❌ Error creating table:', error);
  }
};

export const getAllTasks = (): Task[] => {
  try {
    const result = db.getAllSync('SELECT * FROM tasks ORDER BY id DESC;');
    return result.map((row: any) => ({
      id: row.id,
      title: row.title,
      description: row.description || '',
      dueDate: row.dueDate || null,
      priority: row.priority as 'low' | 'medium' | 'high',
      completed: row.completed === 1,
      imagePath: row.imagePath || null,
    }));
  } catch (error) {
    console.log('Error reading tasks:', error);
    return [];
  }
};

// Add this function - fixes Complete button
export const markAsCompleted = (id: number) => {
  try {
    db.runSync('UPDATE tasks SET completed = 1 WHERE id = ?;', [id]);
  } catch (error) {
    console.log('Complete error:', error);
  }
};

// Add this function - fixes Delete button
export const deleteTask = (id: number) => {
  try {
    // Optional: delete image file too
    const tasks = getAllTasks();
    const task = tasks.find(t => t.id === id);
    if (task?.imagePath) {
      LegacyFileSystem.deleteAsync(task.imagePath, { idempotent: true });
    }

    db.runSync('DELETE FROM tasks WHERE id = ?;', [id]);
  } catch (error) {
    console.log('Delete error:', error);
  }
};