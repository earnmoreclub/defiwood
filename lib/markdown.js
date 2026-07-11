'use strict';

module.exports = renderMarkdown;

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function inline(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer nofollow">$1</a>');
}

function renderMarkdown(markdown) {
  var output = [];
  var listOpen = false;

  String(markdown || '').split(/\r?\n/).forEach(function(line) {
    var listItem = line.match(/^\s*[-*]\s+(.+)/);
    if (listItem) {
      if (!listOpen) output.push('<ul>');
      listOpen = true;
      output.push('<li>' + inline(listItem[1]) + '</li>');
      return;
    }
    if (listOpen) {
      output.push('</ul>');
      listOpen = false;
    }
    if (!line.trim()) return;
    var heading = line.match(/^(#{1,3})\s+(.+)/);
    if (heading) {
      var level = heading[1].length + 1;
      output.push('<h' + level + '>' + inline(heading[2]) + '</h' + level + '>');
    } else {
      output.push('<p>' + inline(line) + '</p>');
    }
  });
  if (listOpen) output.push('</ul>');
  return output.join('\n');
}