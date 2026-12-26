/*****************************************
##########################################
FUNCIONES GLOBALES DE LA WEB - VERSIÓN 1.0
##########################################
*****************************************/

/**** FUNCIÓN PARA INICIAR SPINNER DE CARGA DE LA WEB ****/

function init_preload_spinner(
  preload_spinner_container_element,
  load_spinner = true,
) {
  if (load_spinner) {
    preload_spinner_container_element.removeClass("display-none");

    setTimeout(() => {
      preload_spinner_container_element.addClass("hide-spinner");

      preload_spinner_container_element.removeClass("show-spinner");

      setTimeout(() => {
        BOOL_web_loaded = true;

        preload_spinner_container_element.addClass("display-none");
      }, 300);
    }, 300);
  }
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU TOPBAR ****/

function toggle_submenu_topbar(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra
    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 500);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 500);
}

/**** FUNCION PARA MOSTRAR SUBMENU TOPBAR ****/

function show_submenu_list(submenu_list_element) {
  submenu_list_element.removeClass("display-none");
  submenu_list_element.addClass("display-grid");
  submenu_list_element.addClass("grid-row-1");
}

/**** FUNCION PARA OCULTAR SUBMENU TOPBAR ****/

function hide_submenu_list(submenu_list_element) {
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  submenu_list_element.addClass("display-none");

  setTimeout(() => {
    submenu_list_element.removeClass("display-grid");
    submenu_list_element.removeClass("grid-row-1");
  }, 500);

  toggle_submenu_icon.addClass("fa-chevron-down");
  toggle_submenu_icon.removeClass("fa-chevron-up");

  toggle_submenu_icon.addClass("animation-rotation");

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 500);
}

/**** FUNCION DINAMICA - OCULTAR DINAMICAMENTE EL SUBMENU LIST MEDIANTE EVENTOS MOUSEENTER, MOUSELEAVE Y CLICK ****/

var hide_topbar_submenu_list = function () {
  var timeout = null;

  var clear_time_out = function () {
    clearTimeout(timeout);
    timeout = null;
  };

  $(CLASS_topnav_submenu)
    // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU
    .on("mouseleave", function () {
      let navtop_submenu = $(this);
      let submenu_list = navtop_submenu.children().last();
      let submenu_list_visible = submenu_list.is(":visible");

      clear_time_out();

      if (submenu_list_visible === true) {
        timeout = setTimeout(function () {
          hide_submenu_list(submenu_list);
          timeout = null;
        }, 500);
      }
    })
    // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU LIST
    .on("mouseleave", CLASS_topnav_submenu_list, function () {
      let submenu_list = $(this);
      let submenu_list_visible = submenu_list.is(":visible");

      clear_time_out();

      if (submenu_list_visible === true) {
        timeout = setTimeout(function () {
          hide_submenu_list(submenu_list);
          timeout = null;
        }, 500);
      }
    })
    // EVENTO: CUANDO ENTRA EL MOUSE - TOP NAVIGATION SUBMENU LIST
    .on("mouseenter", CLASS_topnav_submenu_list, function () {
      clear_time_out();
    })
    // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU LIST TOP BAR NAV
    .on("click", CLASS_togicn_submenu, function () {
      let tooglesm_elem = $(this);
      let submenu_list = tooglesm_elem.next();

      clear_time_out();

      toggle_submenu_topbar(submenu_list);
    });
};

/**** FUNCION PARA MOSTRAR / OCULTAR MENU RESPONSIVO ****/

function toggle_responsive_menu() {
  let lista_menu_qs = document.querySelector(".top-menu-responsive");
  let toggle_icon = document.querySelector(".toggle-menu-button");

  let status_lstmenu = document.querySelector(".top-menu-responsive.show-menu");

  if (status_lstmenu != null) {
    // SI ESTA VISIBLE - SE OCULTA

    lista_menu_qs.classList.add("hide-menu");

    setTimeout(() => {
      lista_menu_qs.classList.remove("show-menu");
    }, 500);
    toggle_icon.classList.add("menu-anim-rotation");
  } else {
    // SI ESTA OCULTO - SE MUESTRA

    lista_menu_qs.classList.remove("hide-menu");

    lista_menu_qs.classList.add("show-menu");

    toggle_icon.classList.add("menu-anim-rotation");
  }

  setTimeout(() => {
    toggle_icon.classList.remove("menu-anim-rotation");
  }, 500);
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU DE MENU RESPONSIVO ****/

function toggle_responsive_submenu(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra

    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 250);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 250);
}

/**** FUNCION PARA ABRIR / CERRAR LISTA DE FILTRO DE GALERIA DE IMAGENES ****/

function toggle_gallery_filter(filter_list_element) {
  let filter_list_visible = filter_list_element.is(":visible");
  let toggle_filter_button = filter_list_element.prev();
  let toggle_filter_icon = toggle_filter_button.children().last().children();

  if (filter_list_visible === false) {
    // MOSTRAR

    filter_list_element.removeClass("hide-list");
    filter_list_element.removeClass("display-none");
    filter_list_element.addClass("display-grid");

    toggle_filter_icon.removeClass("fa-chevron-down");
    toggle_filter_icon.addClass("fa-chevron-up");

    toggle_filter_icon.addClass("animation-rotation");
  } else if (filter_list_visible === true) {
    // OCULTAR

    setTimeout(() => {
      filter_list_element.removeClass("display-grid");
      filter_list_element.addClass("display-none");
    }, 250);

    filter_list_element.addClass("hide-list");

    toggle_filter_icon.addClass("fa-chevron-down");
    toggle_filter_icon.removeClass("fa-chevron-up");

    toggle_filter_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_filter_icon.remove("animation-rotation");
  }, 250);
}

/**** FUNCION APLICAR FILTRO DE LISTA - GALERIA DE IMAGENES ****/

function aplly_gallery_filter(gallery_filter_button) {
  let class_selected = "filter-selected";
  let class_txtselected = ".filter-text-value";
  let value_selected = gallery_filter_button.html();
  let list_element = gallery_filter_button.parent();
  // ENCONTRAR EL ELEMENTO QUE ALMACENA Y MUESTRA EL TEXTO EL ITEM SELECCIONADO
  let txt_selected_elem = gallery_filter_button
    .parent()
    .prev()
    .find(class_txtselected);
  // REMOVER A TODOS LOS ITEMS DE LA LISTA LA CLASE SELECTED
  $(CLASS_btnitem_gallery_filter).removeClass(class_selected);
  gallery_filter_button.addClass(class_selected);
  // ACTUALIZAR EL TEXTO DEL FILTRO SELECCIONADO
  txt_selected_elem.html(value_selected);
  // CERRAR LA LISTA DE FILTRO
  toggle_gallery_filter(list_element);
}
