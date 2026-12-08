
// ইসলামপুর উচ্চ বিদ্যালয়
// Main JavaScript File

document.addEventListener("DOMContentLoaded", function () {

    // ছবি পরিবর্তন
    function setupImageUpload(inputId, imageId) {
        const input = document.getElementById(inputId);
        const image = document.getElementById(imageId);

        if (!input || !image) return;

        input.addEventListener("change", function () {
            const file = this.files[0];

            if (file && file.type.startsWith("image/")) {
                const reader = new FileReader();

                reader.onload = function (event) {
                    image.src = event.target.result;
                    localStorage.setItem(imageId, event.target.result);
                };

                reader.readAsDataURL(file);
            }
        });

        const savedImage = localStorage.getItem(imageId);
        if (savedImage) image.src = savedImage;
    }

    setupImageUpload("logoUpload", "schoolLogo");
    setupImageUpload("schoolImageUpload", "schoolImage");

    // পোস্ট সংরক্ষণ
    let posts = JSON.parse(localStorage.getItem("schoolPosts")) || [];

    function savePosts() {
        localStorage.setItem("schoolPosts", JSON.stringify(posts));
    }

    function showPosts() {
        const container = document.getElementById("postList");
        if (!container) return;

        container.innerHTML = "";

        posts.forEach(function (post, index) {
            const div = document.createElement("div");
            div.className = "card";

            const title = document.createElement("h3");
            title.textContent = post.title;

            const content = document.createElement("p");
            content.textContent = post.content;

            const edit = document.createElement("button");
            edit.textContent = "সম্পাদনা";
            edit.onclick = function () {
                const newTitle = prompt("নতুন শিরোনাম", post.title);
                if (newTitle === null) return;

                const newContent = prompt("নতুন লেখা", post.content);
                if (newContent === null) return;

                posts[index].title = newTitle;
                posts[index].content = newContent;
                savePosts();
                showPosts();
            };

            const remove = document.createElement("button");
            remove.textContent = "মুছে ফেলুন";
            remove.style.marginLeft = "8px";

            remove.onclick = function () {
                if (confirm("পোস্টটি মুছে ফেলবেন?")) {
                    posts.splice(index, 1);
                    savePosts();
                    showPosts();
                }
            };

            div.append(title, content, edit, remove);
            container.appendChild(div);
        });
    }

    // নতুন পোস্ট
    const postForm = document.getElementById("postForm");

    if (postForm) {
        postForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const title = document.getElementById("postTitle").value.trim();
            const content = document.getElementById("postContent").value.trim();

            if (!title || !content) {
                alert("সব তথ্য পূরণ করুন");
                return;
            }

            posts.unshift({
                title: title,
                content: content,
                date: new Date().toLocaleDateString("bn-BD")
            });

            savePosts();
            showPosts();
            postForm.reset();

            alert("পোস্ট সংরক্ষণ হয়েছে");
        });
    }

    // নোটিশ সংরক্ষণ
    let notices = JSON.parse(localStorage.getItem("schoolNotices")) || [];

    function showNotices() {
        const container = document.getElementById("noticeList");
        if (!container) return;

        container.innerHTML = "";

        notices.forEach(function (notice) {
            const div = document.createElement("div");
            div.className = "card";

            const heading = document.createElement("h3");
            heading.textContent = notice.title;

            const description = document.createElement("p");
            description.textContent = notice.content;

            div.append(heading, description);
            container.appendChild(div);
        });
    }

    const noticeForm = document.getElementById("noticeForm");

    if (noticeForm) {
        noticeForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const title = document.getElementById("noticeTitle").value.trim();
            const content = document.getElementById("noticeContent").value.trim();

            if (!title || !content) return alert("সব তথ্য পূরণ করুন");

            notices.unshift({
                title: title,
                content: content
            });

            localStorage.setItem("schoolNotices", JSON.stringify(notices));

            showNotices();
            noticeForm.reset();

            alert("নোটিশ প্রকাশ হয়েছে");
        });
    }

    // গ্যালারি
    const galleryInput = document.getElementById("galleryUpload");
    const gallery = document.getElementById("gallery");

    let galleryImages = JSON.parse(localStorage.getItem("schoolGallery")) || [];

    function showGallery() {
        if (!gallery) return;

        gallery.innerHTML = "";

        galleryImages.forEach(function (src) {
            const img = document.createElement("img");
            img.src = src;
            img.alt = "স্কুলের ছবি";
            gallery.appendChild(img);
        });
    }

    if (galleryInput) {
        galleryInput.addEventListener("change", function () {
            Array.from(this.files).forEach(function (file) {
                if (!file.type.startsWith("image/")) return;

                const reader = new FileReader();

                reader.onload = function (event) {
                    galleryImages.push(event.target.result);

                    localStorage.setItem(
                        "schoolGallery",
                        JSON.stringify(galleryImages)
                    );

                    showGallery();
                };

                reader.readAsDataURL(file);
            });
        });
    }

    showPosts();
    showNotices();
    showGallery();

});
