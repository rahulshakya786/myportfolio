(function($) {
    
  'use strict';

  function windowSize( el ) {
    var result = 0;
    if("height" == el)
        result = window.innerHeight ? window.innerHeight : $(window).height();
    if("width" == el)
      result = window.innerWidth ? window.innerWidth : $(window).width();

    return result; 
  }
  function radioButtonGroup( buttonGroup ) {
    eventie.bind( buttonGroup, 'click', function( event ) {
      // only work with buttons
      if ( !matchesSelector( event.target, '.filter-project' ) ) {
          return;
      }
      classie.remove( buttonGroup.querySelector('.is-checked'), 'is-checked' );
      classie.add( event.target, 'is-checked' );
    });
  }


  /**
   * =====================================
   * Function for email address validation         
   * =====================================
   */
  function isValidEmail(emailAddress) {
    var pattern = new RegExp(/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i);
    return pattern.test(emailAddress);
  };


  /**
   * ===============================
   * Change style for mobile version
   * ===============================
   */
  var forMobile =  function() {
    var windowWidth = windowSize("width");
    if( windowWidth <= 767 ) {
      $('.features-section-13').find('.changed')
        .removeClass('openText')
        .addClass('closeText');
    }
    else {
      $('.features-section-13').find('.changed')
        .removeClass('closeText')
        .addClass('openText');
    }
  };


  /**
   * =====================================
   * Function for features section 12
   * - Active detail div full width      
   * =====================================
   */
  var fullWidthSection = function(){
    var width = $('.features-section-12').find('.full-width').width();
    $('.features-section-12').find('.each-content').each(function() {
        $(this).css('width', width);
    });
  };



  $(window).on('resize',function(){

    forMobile();
    fullWidthSection();

  });



  // makes sure the whole site is loaded
  $(window).on('load', function() {

    /**
     * ================================
     * PRELOADER                     
     * ================================
     */
    // will first fade out the loading animation
    $("#main-preloader").fadeOut();
    //then background color will fade out slowly
    $("#main-preloader .loading-center-absolute").delay(200).fadeOut(300);

  }); 



  $(document).on('ready', function() {

    forMobile();
    fullWidthSection();
    $('[data-toggle="popover"]').popover(); 

    /**
     * =======================================
     * SUBCRIBE  BUTTON SCROLL FROM HOME PAGE
     * =======================================
     */
    $('.btn-scroll').localScroll({
      offset: -Math.abs($('#header-navbar').height())
    });



    /**
     * =======================================
     * NAVIGATION SCROLL
     * =======================================
     */
    $('.navbar-nav').onePageNav({
      currentClass: 'active',
      scrollThreshold: 0.2, // Adjust if Navigation highlights too early or too late
      scrollSpeed: 1000
    });

    $('.navbar-nav, .btn-scroll').localScroll({
      offset: -Math.abs($('.sa-header-nav-1').height())
    });



    /**
     * ======================================
     *  STICKY NAVBAR 
     * ======================================
     */
    //if ( matchMedia( 'only screen and (min-width: 768px)' ).matches ) {
        $(document).on('scroll', function() {
          var scrollPos = $(this).scrollTop();

          if( scrollPos > 10 ) {
            $('.sa-nav-fixed').addClass('navbar-home');
          } 
          else {
            $('.sa-nav-fixed').removeClass('navbar-home');
          }
        });
    //}



    /**
     * =======================================
     * WOW ANIMATION
     * =======================================
     */
    var wow = new WOW({ mobile: false });
    wow.init();




    /**
     * ===================================================================
     * Bootstrap Internet Explorer 10 in Windows 8 and Windows Phone 8 FIX
     * ===================================================================
     */
    if (navigator.userAgent.match(/IEMobile\/10\.0/)) {
      var msViewportStyle = document.createElement('style')
      msViewportStyle.appendChild(
        document.createTextNode(
          '@-ms-viewport{width:auto!important}'
        )
      )
      document.querySelector('head').appendChild(msViewportStyle)
    };


    /**
     * =======================================
     * PARALLAX
     * =======================================
     */
    $(window).stellar({
      responsive: true,
      horizontalScrolling: false,
      hideDistantElements: false,
      horizontalOffset: 0,
      verticalOffset: 0,
    });


    /**
     * =======================================
     * Slider
     * =======================================
     */
    $('.content-slider .click').on('click', function(event) {
      event.preventDefault();
      var parentPosition = $(this).closest('.content-slider'),
          actionPosition = $(this).attr('data-click-for');

      parentPosition.find('.active').removeClass('active');
      $(this).addClass('active');
      parentPosition.find(actionPosition).addClass('active');
    });


    /**
     * ==============================
     * PROJECT LOADING           
     * ==============================
     */
    $('.sa-view-project-detail').on('click', function(event) {
      event.preventDefault();
      var href          = $(this).attr('href') + ' ' + $(this).attr('data-action'),
          dataShow      = $('#project-gallery-view'),
          dataShowMeta  = $('#project-gallery-view meta'),
          dataHide      = $('#project-gallery'),
          preLoader     = $('#project-filter-loader'),
          backBtn       = $('#back-button'),
          filterBtn     = $('#filter-button');

      dataHide.animate( { 'marginLeft':'-120%' }, { duration: 400, queue: false } );
      filterBtn.animate( { 'marginLeft':'-120%' }, { duration: 400, queue: false } );
      dataHide.fadeOut(400);
      filterBtn.fadeOut(400);
      setTimeout( function() { preLoader.show(); }, 400);
      setTimeout( function() {
        dataShow.load( href, function() {
          dataShowMeta.remove();
          preLoader.hide();
          dataShow.fadeIn(600);
          backBtn.fadeIn(600);
        });
      },800);
    });

    $('#back-button').on('click', function(event) {
      event.preventDefault();
      var dataShow    = $('#project-gallery'),
          dataHide    = $('#project-gallery-view'),
          filterBtn   = $('#filter-button');

      $("[data-animate]").each( function() {
        $(this).addClass($(this).attr('data-animate'));
      });

      dataHide.fadeOut(400);
      $(this).fadeOut(400);
      setTimeout(function(){
        dataShow.animate( { 'marginLeft': '0' }, { duration: 400, queue: false } );
        filterBtn.animate( { 'marginLeft': '0' }, { duration: 400, queue: false } );
        dataShow.fadeIn(400);
        filterBtn.fadeIn(400);
      },400);
      setTimeout(function(){
        dataShow.find('.fadeInRight, .fadeInLeft, .fadeInUp, .fadeInDown').removeClass('fadeInRight').removeClass('fadeInLeft').removeClass('fadeInUp').removeClass('fadeInDown');
      },1500);
    });


    /***********************************************************/
    /* TESTIMONIAL SYNC WITH CLIENTS                           */
    /***********************************************************/
    var slider1 = ".carousel-slider-1";
    var slider2 = ".carousel-slider-2";
    var slider3 = ".testimonial-slider-1";

    // Start: slider1
    $(slider1).owlCarousel({
      autoPlay: 5000,
      stopOnHover : true,
      navigation: true,
      singleItem : true,
      slideSpeed : 1000,
      afterAction : syncPosition,
      navigation: true,
      navigationText: [
        "",
        "<img src='' alt=''><i class='fa fa-angle-right'></i>"
      ],
      pagination:false,
      responsiveRefreshRate : 200,
      afterInit : function(el){
        el.find(".owl-item").eq(0).addClass("synced");
      }
    });
    function syncPosition(el){
      var current = this.currentItem;
      $(slider1)
        .find(".owl-item")
        .removeClass("synced")
        .eq(current)
        .addClass("synced");

      var imageLink = $(slider1)
          .find(".owl-item")
          .eq(current)
          .next(".owl-item")
          .find('.profile-pic img').attr('src');

      if(!imageLink) {
        var imageLink = $(slider1)
            .find(".owl-item")
            .find('.profile-pic img')
            .attr('src');
      }
      $(slider1).find('.owl-next')
        .find('img')
        .fadeOut(300)
        .attr('src', imageLink)
        .fadeIn(300);
    }
    // End: slider1
    // Start: slider2
    $(slider2).owlCarousel({
      autoPlay: 5000,
      stopOnHover : true,
      navigation: true,
      singleItem : true,
      slideSpeed : 1000,
      navigation: false,
      pagination:false,
      responsiveRefreshRate : 200,
      afterInit : function(el){
        el.find(".owl-item").eq(0).addClass("synced");
      }
    });
    // End: slider2
    // Start: slider3
    $(slider3).flickity({
      // options
      wrapAround: true,
      rightToLeft: false,
      prevNextButtons: false,
      //pageDots: false,
    });
    // End: slider3


    /**
     * ============================
     * CONTACT FORM 1
     * ============================
    */
    $("#contact-form-1").submit(function(e) {
      e.preventDefault();
      var success = $(this).find('.email-success'),
        failed = $(this).find('.email-failed'),
        postUrl = $(this).attr('action');

      var data = {
        name: $(this).find('.contact-name').val(),
        email: $(this).find('.contact-email').val(),
        message: $(this).find('.contact-message').val()
      };

      console.log(success.text());
      console.log(data['name']+data['email']+data['message']);

      if ( isValidEmail(data['email']) && (data['message'].length > 1) && (data['name'].length > 1) ) {
        $.ajax({
          type: "POST",
          url: postUrl,
          data: data,
          success: function() {
            success.delay(500).fadeIn(1000);
            failed.fadeOut(500);
          }
        });
      } else {
        failed.delay(500).fadeIn(1000);
        success.fadeOut(500);
      }

      return false;
    });


    /**
     * ============================
     * CONTACT FORM 1
     * ============================
    */
    $("#contact-form-1").submit(function(e) {
      e.preventDefault();
      var success = $(this).find('.email-success'),
        failed = $(this).find('.email-failed'),
        loader = $(this).find('.email-loading'),
        postUrl = $(this).attr('action');

      var data = {
        name: $(this).find('.contact-name').val(),
        email: $(this).find('.contact-email').val(),
        message: $(this).find('.contact-message').val()
      };

      if ( isValidEmail(data['email']) && (data['message'].length > 1) && (data['name'].length > 1) ) {
        $.ajax({
          type: "POST",
          url: postUrl,
          data: data,
          beforeSend: function() {
            loader.fadeIn(1000);
          },
          success: function(data) {
            loader.fadeOut(1000);
            success.delay(500).fadeIn(1000);
            failed.fadeOut(500);
          },
          error: function(xhr) { // if error occured
            loader.fadeOut(1000);
            failed.delay(500).fadeIn(1000);
            success.fadeOut(500);
          },
          complete: function() {
            loader.fadeOut(1000);
          }
        });
      } else {
        loader.fadeOut(1000);
        failed.delay(500).fadeIn(1000);
        success.fadeOut(500);
      }

      return false;
    });


    /**
     * ============================
     * CONTACT FORM 2
     * ============================
    */
    $("#contact-form-2").submit(function(e) {
      e.preventDefault();
      var success = $(this).find('.email-success'),
        failed = $(this).find('.email-failed'),
        loader = $(this).find('.email-loading'),
        postUrl = $(this).attr('action');

      var data = {
        name: $(this).find('.contact-name').val(),
        email: $(this).find('.contact-email').val(),
        subject: $(this).find('.contact-subject').val(),
        message: $(this).find('.contact-message').val()
      };

      if ( isValidEmail(data['email']) && (data['message'].length > 1) && (data['name'].length > 1) ) {
        $.ajax({
          type: "POST",
          url: postUrl,
          data: data,
          beforeSend: function() {
            loader.fadeIn(1000);
          },
          success: function(data) {
            loader.fadeOut(1000);
            success.delay(500).fadeIn(1000);
            failed.fadeOut(500);
          },
          error: function(xhr) { // if error occured
            loader.fadeOut(1000);
            failed.delay(500).fadeIn(1000);
            success.fadeOut(500);
          },
          complete: function() {
            loader.fadeOut(1000);
          }
        });
      } else {
        loader.fadeOut(1000);
        failed.delay(500).fadeIn(1000);
        success.fadeOut(500);
      }

      return false;
    });



    /**
     * ============================
     * MAP Init
     * ============================
    */
    $('.btn-map').on('click', function(e) {
      e.preventDefault();

      var el = $(this).closest('.part-2'),
        fa = $(this).find('.fa');
      
      if( el.hasClass('showMap') ) {
        el.removeClass('showMap').addClass('hideMap');

      }else {
        el.removeClass('hideMap').addClass('showMap');
      }
    });

      

    /**
     * ============================
     * MAP INIT
     * ============================
     */
    var map1 = ".mapCall";
    if( $(map1).length ) {
      // Google Map
      var LocsA = [{
        lat: 45.9,
        lon: 10.85,
        title: 'Title A1',
        html: '<h3>Content A1</h3>',
        icon: '../../assets/images/map-location.png',
        animation: google.maps.Animation.DROP
      }];
      var draggableValue;
      if( windowSize("width") < 768 ){
        draggableValue = false;   /*This option is used for disabling drag.*/
      }
      else{
        draggableValue = true;   /*This option is used for disabling drag.*/
      }
      new Maplace({
        locations: LocsA,
        map_div: map1,
        start: 4,
        view_all_text: '',
        mapTypeControl: true,  /*This option will hide map type.*/
        draggable: draggableValue,   /*This option is used for disabling drag.*/
        scaleControl: false,   /*This option is used for disable zoom by scale.*/
        scrollwheel: false,   /*This option is used for disable zoom on mouse.*/
        navigationControl: true,   /**/
        streetViewControl: true,   /**/
        shared: {
          zoom: 14,
          html: '%index'
        }
      }).Load();
    }

  });


 

} (jQuery) );
