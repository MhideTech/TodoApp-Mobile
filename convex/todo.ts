import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getTodos = query({
  handler: async (ctx) => {
    return await ctx.db.query("todos").withIndex("by_order").collect();
  },
});

export const addTodo = mutation({
  args: { 
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const trimmed = args.text.trim();
    if (!trimmed) throw new Error("Todo text cannot be empty");

    return await ctx.db.insert("todos", {
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
      order: Date.now(),
    });
  },
});

export const toggleTodo = mutation({
  args: { id: v.id("todos"), completed: v.boolean() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { completed: args.completed });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const clearCompleted = mutation({
  handler: async (ctx) => {
    const allTodos = await ctx.db.query("todos").collect();
    const completed = allTodos.filter((t) => t.completed);

    for (const todo of completed) {
      await ctx.db.delete(todo._id);
    }

    return { success: true, deleted: completed.length };
  },
});

export const updateTodo = mutation({
  args: { 
    id: v.id("todos"), 
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const trimmed = args.text.trim();
    if (!trimmed) throw new Error("Text cannot be empty");

    await ctx.db.patch(args.id, { 
      text: trimmed,
    });
    return { success: true };
  },
});

export const reorderTodos = mutation({
  args: { order: v.array(v.id("todos")) },
  handler: async (ctx, args) => {
    const { order } = args;
    for (let i = 0; i < order.length; i++) {
      await ctx.db.patch(order[i], { order: i });
    }
    return { success: true };
  },
});