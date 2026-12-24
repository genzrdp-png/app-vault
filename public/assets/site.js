(function () {
  var status = document.getElementById("action-status");

  function say(message) {
    if (status) status.textContent = message;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  var copyLink = document.getElementById("copy-link");
  if (copyLink) {
    copyLink.addEventListener("click", function () {
      var url = window.location.href.split("#")[0];
      copyText(url).then(function () {
        say(copyLink.getAttribute("data-done") || "OK");
      }).catch(function () {
        say(copyLink.getAttribute("data-fail") || "");
      });
    });
  }

  var shareLink = document.getElementById("share-link");
  if (shareLink) {
    if (!navigator.share) {
      shareLink.hidden = true;
    } else {
      shareLink.addEventListener("click", function () {
        navigator.share({
          title: document.title,
          url: window.location.href.split("#")[0]
        }).catch(function () {});
      });
    }
  }

  var copySha = document.getElementById("copy-sha");
  if (copySha) {
    copySha.addEventListener("click", function () {
      var sha = copySha.getAttribute("data-sha") || "";
      copyText(sha).then(function () {
        say(copySha.getAttribute("data-done") || "OK");
      }).catch(function () {
        say(copySha.getAttribute("data-fail") || "");
      });
    });
  }

  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var banner = document.getElementById("ios-banner");
  if (ios && banner) banner.classList.add("is-visible");

  var qrHost = document.getElementById("qr");
  if (qrHost && typeof qrcode === "function") {
    var url = window.location.href.split("#")[0];
    var qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    var count = qr.getModuleCount();
    var quiet = 4;
    var dim = count + quiet * 2;
    var parts = [];
    parts.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + dim + " " + dim + '" role="img" aria-label="' + (qrHost.getAttribute("data-label") || "QR") + '">');
    parts.push('<rect width="100%" height="100%" fill="#ffffff"/>');
    for (var row = 0; row < count; row++) {
      for (var col = 0; col < count; col++) {
        if (qr.isDark(row, col)) {
          parts.push('<rect x="' + (col + quiet) + '" y="' + (row + quiet) + '" width="1" height="1" fill="#1c1915"/>');
        }
      }
    }
    parts.push("</svg>");
    qrHost.innerHTML = parts.join("");
  }
})();
