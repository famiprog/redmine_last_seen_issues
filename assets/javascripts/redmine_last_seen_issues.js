// global: positioning last_seen_issues entry before logged in div
var lastSeenIssuesKey = "last_seen_issues";
var queryIdKey = "last_seen_issues_query_id";

$(document).ready(function () {
    var $li = $(".last-seen-issues");
    var $login_menu = $("div#loggedas");
    if ($login_menu.length > 0) {
        $li.prependTo($login_menu);
    } else {
        // Redmine 7 has no "Logged in as" div: the account menu is a dropdown under the avatar,
        // so show the entry directly in the top bar, before the avatar (.top-menu__links: styled like the other top links)
        $("<div class='top-menu__links'></div>").append($li).prependTo($("#top-menu .profile-menu"));
    }
});

function updateLastSeenIssues(issueId, displayLimit) {
    var lastSeenIssuesQueue = [];
    if (localStorage.getItem(lastSeenIssuesKey)) {
        lastSeenIssuesQueue = JSON.parse(localStorage.getItem(lastSeenIssuesKey));
    }

    // if id already exists remove it, will be added at the top of queue because becomes latest issue seen
    if (lastSeenIssuesQueue.includes(issueId)) {
        var indexOfExistingId = lastSeenIssuesQueue.indexOf(issueId);
        lastSeenIssuesQueue.splice(indexOfExistingId, 1);
    }

    // add id as first element
    lastSeenIssuesQueue.unshift(issueId);

    // remove last extra elements if setting limit is exceded
    if (lastSeenIssuesQueue.length > displayLimit) {
        var nrOfDeletedElements = lastSeenIssuesQueue.length - displayLimit;
        lastSeenIssuesQueue.splice(lastSeenIssuesQueue.length - nrOfDeletedElements);
    }

    localStorage.setItem(lastSeenIssuesKey, JSON.stringify(lastSeenIssuesQueue));
}

function removeDeletedOrExtraIds(removeIds) {
    var lastSeenIssuesQueue = [];
    
    if (localStorage.getItem(lastSeenIssuesKey)) {
        lastSeenIssuesQueue = JSON.parse(localStorage.getItem(lastSeenIssuesKey));

        // remove ids for deleted/extra issues
        if (removeIds && removeIds.length > 0) {
            for (var id of removeIds) {
                var index = lastSeenIssuesQueue.indexOf(id);
                if (index !== -1) {
                    lastSeenIssuesQueue.splice(index, 1);
                }
            }
        }

        localStorage.setItem(lastSeenIssuesKey, JSON.stringify(lastSeenIssuesQueue));
    }
}