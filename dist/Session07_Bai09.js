"use strict";
(() => {
    class Comment {
        constructor(id, userId, content) {
            this.id = id;
            this.userId = userId;
            this.content = content;
            this.replies = [];
        }
        addReply(reply) {
            this.replies.push(reply);
        }
    }
    class Post {
        constructor(id, userId, content) {
            this.id = id;
            this.userId = userId;
            this.content = content;
            this.likes = [];
            this.comments = [];
        }
        addLike(userId) {
            if (!this.likes.includes(userId)) {
                this.likes.push(userId);
            }
        }
        addComment(comment) {
            this.comments.push(comment);
        }
    }
    class User {
        constructor(id) {
            this.id = id;
            this.posts = [];
            this.followers = [];
            this.following = [];
        }
        createPost(postId, content) {
            const newPost = new Post(postId, this.id, content);
            this.posts.push(newPost);
            return newPost;
        }
        comment(post, commentId, content, parentComment) {
            const newComment = new Comment(commentId, this.id, content);
            if (parentComment) {
                parentComment.addReply(newComment);
            }
            else {
                post.addComment(newComment);
            }
        }
        follow(user) {
            if (!this.following.includes(user.id)) {
                this.following.push(user.id);
                user.followers.push(this.id);
            }
        }
        likePost(post) {
            post.addLike(this.id);
        }
        viewFeed(users) {
            console.log(`Feed cua User ${this.id}:`);
            for (const userId of this.following) {
                const followedUser = users.find(u => u.id === userId);
                if (followedUser) {
                    followedUser.posts.forEach(post => {
                        console.log(`- Bai viet #${post.id} cua User ${followedUser.id}: ${post.content}`);
                    });
                }
            }
        }
    }
    const user1 = new User(1);
    const user2 = new User(2);
    const user3 = new User(3);
    user1.follow(user2);
    user1.follow(user3);
    const post1 = user2.createPost(101, "Hom nay troi dep qua!");
    const post2 = user3.createPost(102, "Minh vua hoc typescipt xong!");
    user1.likePost(post1);
    user1.comment(post1, 201, "Dung roi!", undefined);
    const commentReply = new Comment(202, 2, "Cam on nhe!");
    user1.comment(post1, 203, "Khong co gi!", commentReply);
    post1.addComment(commentReply);
    user1.viewFeed([user1, user2, user3]);
})();
