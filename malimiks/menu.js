function showDairyPopup(popupId) {
    document.getElementById(popupId).style.display = 'block';
    document.getElementById('dairyOverlay').style.display = 'block';
}

function closeDairyPopup(popupId) {
    document.getElementById(popupId).style.display = 'none';
    document.getElementById('dairyOverlay').style.display = 'none';
}

function closeAllDairyPopups() {
    document.getElementById('dairyContactPopup').style.display = 'none';
    document.getElementById('dairyAboutPopup').style.display = 'none';
    document.getElementById('dairyLocationPopup').style.display = 'none';
    document.getElementById('dairyOverlay').style.display = 'none';
}