/* 折叠段落展开时更新序号标记 */
(function () {
  var detail = document.querySelector('.detail');
  if (!detail) { return; }
  detail.addEventListener('toggle', function () {
    detail.style.borderColor = detail.open ? 'rgba(34,211,238,.45)' : 'rgba(34,211,238,.20)';
  });
})();