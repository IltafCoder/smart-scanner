function openTab(tabName, elmnt) {
    var i, tabcontent, tablinks;
    
    // Hide all tab contents
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Remove active class from all tablinks
    tablinks = document.getElementsByClassName("tablink");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // Show selected tab and add active class
    document.getElementById(tabName).style.display = "block";
    elmnt.classList.add("active");
}


// Tab switching function (keep this)
function openTab(tabName, elmnt) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablink");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    document.getElementById(tabName).style.display = "block";
    elmnt.classList.add("active");
}

// Zebra scanner works like keyboard
const input = document.getElementById('barcode_input');
const scanBtn = document.getElementById('scan_btn');

scanBtn.addEventListener('click', () => {
    input.focus(); // focuses input so Zebra scanner output goes here
});

// Detect Enter key from scanner
input.addEventListener('keypress', function(e) {
    if(e.key === 'Enter'){
        const code = input.value.trim();
        if(code){
            // Here you would send code to backend
            // For demo, just show in result div
            document.getElementById('result').innerHTML = `Scanned Barcode: ${code}`;
            input.value = '';
            input.focus();
        }
    }
});

// Autofocus input on page load
window.onload = () => input.focus();
