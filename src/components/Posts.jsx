import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  // เก็บข้อมูลโพสต์ทั้งหมดไว้ใน State เพื่อให้ React สามารถ Update หน้าเว็บเมื่อข้อมูลเปลี่ยน
  const [postList, setPostList] = useState(postData);

  // Function สำหรับเพิ่มจำนวน Like ของโพสต์ที่ถูกกด
  const likePost = (postIndex) => {
    // สร้าง Array ใหม่โดย Copy ข้อมูลเดิมออกมา
    // เพื่อไม่แก้ไข State เดิมโดยตรง
    const newPostList = [...postList];

    // เข้าไปหาโพสต์ตามตำแหน่งที่ส่งเข้ามา
    // แล้วเพิ่มจำนวน Like ขึ้น 1
    newPostList[postIndex].likes = newPostList[postIndex].likes + 1;

    // ส่งข้อมูล Array ใหม่กลับไปเก็บใน State
    // ทำให้หน้าเว็บแสดงจำนวน Like ที่อัปเดตแล้ว
    setPostList(newPostList);
  };

  // Function สำหรับลดจำนวน Like ของโพสต์ที่ถูกกด
  const dislikePost = (postIndex) => {
    // Copy Array เดิมออกมาเป็น Array ใหม่
    const newPostList = [...postList];

    // เช็คก่อนว่า Like ยังมากกว่า 0 หรือไม่
    // เพื่อป้องกันไม่ให้จำนวน Like ติดลบ
    if (newPostList[postIndex].likes > 0) {
      // ลดจำนวน Like ลง 1
      newPostList[postIndex].likes = newPostList[postIndex].likes - 1;

      // อัปเดต State ด้วยข้อมูลใหม่
      setPostList(newPostList);
    }
  };

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>

      <div class="post-list">
        {/* นำข้อมูล postList มาแสดงผลทีละรายการด้วย map */}
        {postList.map((post, index) => {
          return (
            <div key={index} class="post-item">
              <div class="post-header">
                <h2>{post.title}</h2>

                <div class="post-social-media-stats">
                  <span class="stats-topic">Likes: </span>

                  {/* แสดงจำนวน Like ของแต่ละโพสต์ */}
                  <span class="post-likes">{post.likes}</span>
                </div>
              </div>

              {/* แสดงข้อความของโพสต์ */}
              <p class="post-content">{post.content}</p>

              <div class="post-actions">
                <button
                  class="like-button"
                  onClick={() => {
                    // ส่งตำแหน่งของโพสต์ที่กดไปให้ Function likePost
                    likePost(index);
                  }}
                >
                  Like
                </button>

                <button
                  class="dislike-button"
                  onClick={() => {
                    // ส่งตำแหน่งของโพสต์ที่กดไปให้ Function dislikePost
                    dislikePost(index);
                  }}
                >
                  Dislike
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;

/*
เอาไว้ให้ตัวเองว่าในส่วนนี้มีอะไรบ้าง เพื่อที่จะได้เข้าใจการทำงานของระบบนี้
useState(postData) = เอาข้อมูลเริ่มต้นมาเก็บไว้ และบอก React ว่า "ข้อมูลนี้อาจมีการเปลี่ยน"
[...postList] = ทำสำเนา Array ใหม่ เพราะ React ไม่อยากให้เราแก้ State เดิมตรง ๆ
map() = วนข้อมูลใน Array แล้วสร้าง UI ออกมาทีละโพสต์
index = ใช้ระบุว่าเรากำลังกด Like/Dislike ของโพสต์ตัวไหน
setPostList() = แจ้ง React ว่าข้อมูลเปลี่ยนแล้ว ให้ Render หน้าใหม่

*/