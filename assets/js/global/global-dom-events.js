/***************************************************
####################################################
EVENTOS DE ELEMENTOS DOM HTML GLOBALES - VERSIÓN 1.0
####################################################
****************************************************/

$(document).ready(function () {
  /**** EJECUTAR LLAMADO DE FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  load_startup_functions();

  /**** FUNCIÓN QUE LLAMA TODAS LAS FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  function load_startup_functions() {
    // INICIAR PRELOAD [SPINNER DE CARGA] DE LA WEB
    init_preload_spinner(preload_spinner_container_element, false);
  }

  // FUNCIÓN: OCULTAR DINAMICAMENTE EL SUBMENU LIST MEDIANTE EVENTOS MOUSEENTER, MOUSELEAVE Y CLICK

  hide_topbar_submenu_list();

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU DE MENU RESPONSIVO

  $(CLASS_responsive_togicn_submenu).on("click", function () {
    var tooglesm_elem = $(this);
    var submenu_list = tooglesm_elem.next();

    toggle_responsive_submenu(submenu_list);
  });

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR MENÚ PRINCIPAL RESPONSIVO (TOPBAR)

  $(CLASS_togicn_menu).on("click", function () {
    toggle_responsive_menu();
  });

});
