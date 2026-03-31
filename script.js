document.getElementById('btn').addEventListener('click', function(e) {

    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    if (username === '' || password === '') {
        alert('กรุณากรอกข้อมูลให้ครบ!');
        return;
    }

      if (!/^[a-zA-Z]+$/.test(username)) {
        alert('Username ใช้ภาษาอังกฤษเท่านั้น!');
        return;
    }

      if (!/^[a-zA-Z0-9]+$/.test(password)) {
        alert('Password ใช้ตัวเลขและภาษาอังกฤษเท่านั้น!');
        return;
    }

    if (password.length < 6) {
        alert('Password ต้องมีอย่างน้อย 6 ตัวอักษร!');
        return;
    }

    alert('สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ ' + username);
});