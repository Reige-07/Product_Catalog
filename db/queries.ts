import { title } from "process"
import {db} from "./db"
import {users, posts} from "./schema"
import {eq} from "drizzle-orm"

export async function createUser(name:string, email: string) {
    return db.insert(users).values({name,email}).returning()
}

export async function createPost(title: string, content:string, userId: number) {
    return db.insert(posts).values({title, content, userId}).returning()
}

export async function getPostWithAuthor() {
    return db
      .select({
        id: posts.id,
        title: posts.title,
        author: users.name,
      })
      .from(posts)
      .leftJoin(users, eq(posts.userId, users.id))
}

export async function getAuthors() {
    return db.select().from(users)
}

export async function deletePost(postId: number) {
    return db.delete(posts).where(eq(posts.id, postId))
}

export default async function Page() {
    const authors = await getAuthors()
}