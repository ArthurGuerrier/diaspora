// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-v3-or-Later

app.views.LikesWho = app.views.Base.extend({

  templateName: "likes-who",
  className: "likes-who",

  events: {
    "mouseenter": "cancelClose",
    "mouseleave": "scheduleClose"
  },

  initialize: function(options) {
    this.interactions = options.interactions;
    this.getAnchor = options.anchor;
    this.isOpen = false;
    this.loading = false;
    this.closeTimer = null;
  },

  presenter: function() {
    return _.extend(this.defaultPresenter(), {
      loading: this.loading,
      likes: this.interactions.likes.toJSON()
    });
  },

  show: function() {
    this.cancelClose();
    if(this.isOpen) { return; }

    if(app.views.LikesWho.current && app.views.LikesWho.current !== this) {
      app.views.LikesWho.current.close();
    }
    app.views.LikesWho.current = this;

    this.isOpen = true;
    this.loading = this.interactions.likes.length === 0;
    $("body").append(this.render().el);
    this.position();
    this.load();
  },

  close: function() {
    this.cancelClose();
    this.isOpen = false;
    this.$el.remove();
    if(app.views.LikesWho.current === this) {
      app.views.LikesWho.current = null;
    }
  },

  cancelClose: function() {
    if(this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  },

  scheduleClose: function() {
    this.cancelClose();
    this.closeTimer = setTimeout(_.bind(this.close, this), 250);
  },

  position: function() {
    var anchor = this.getAnchor();
    var offset = anchor.offset();
    this.$el.css({
      top: offset.top + anchor.outerHeight() + 6,
      left: offset.left
    });
  },

  load: function() {
    this.interactions.likes.fetch({
      success: _.bind(function() {
        this.loading = false;
        if(this.isOpen) { this.render(); }
      }, this),
      error: _.bind(function() {
        this.loading = false;
        if(this.isOpen) { this.render(); }
      }, this)
    });
  }
});
// @license-end
