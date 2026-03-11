import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { Content } from "next/font/google";
import { title } from "process";

export const users = sqliteTable("users",{
    id: integer("id").primaryKey({autoIncrement: true}),
    name: text("name").notNull(),
    email: text("email").notNull(),
})

export const posts = sqliteTable("posts",{
    id: integer("id").primaryKey({autoIncrement: true}),
    title: text("title").notNull(),
    content: text("content").notNull(),
    userId: integer("user_id")
        .notNull()
        .references(() => users.id),
})