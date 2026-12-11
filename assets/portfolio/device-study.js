(() => {
  window.deviceInset = alt => {
    const chip = document.createElement('span');
    chip.className = 'device-inset';
    const img = new Image();
    img.alt = alt;
    img.src = '/assets/portfolio/doctoral-device.webp';
    chip.append(img);
    return chip;
  };
})();
