/**
 * 导航相关的工具函数
 */

/**
 * 检查路径是否激活
 * @param {string} currentPath - 当前路径
 * @param {string} itemPath - 菜单项路径
 * @returns {boolean} 是否激活
 */
export const isPathActive = (currentPath, itemPath) => {
  if (itemPath === '/') {
    return currentPath === itemPath;
  }
  return currentPath.startsWith(itemPath);
};

/**
 * 过滤菜单项基于模块启用状态
 * @param {Array} menuItems - 菜单项数组
 * @param {Function} isModuleEnabled - 模块启用检查函数
 * @returns {Array} 过滤后的菜单项
 */
export const filterMenuItemsByModule = (menuItems, isModuleEnabled) => {
  return menuItems.filter(item => 
    !item.module || isModuleEnabled(item.module)
  );
};

/**
 * 过滤菜单项基于权限
 * @param {Array} menuItems - 菜单项数组
 * @param {Function} checkPermission - 权限检查函数
 * @param {Function} isAdmin - 管理员检查函数
 * @returns {Array} 过滤后的菜单项
 */
export const filterMenuItems = (menuItems, enabledModules, permissions) => {
  const isModuleOn = (moduleKey) => {
    if (!moduleKey) return true;
    if (typeof enabledModules === 'function') {
      try { return !!enabledModules(moduleKey); } catch { return true; }
    }
    if (enabledModules && typeof enabledModules === 'object') {
      return !!enabledModules[moduleKey];
    }
    return true;
  };

  const hasPermission = (permissionKey) => {
    if (!permissionKey) return true;
    if (typeof permissions === 'function') {
      try { return !!permissions(permissionKey); } catch { return false; }
    }
    if (permissions && typeof permissions === 'object') {
      return !!permissions[permissionKey];
    }
    return true;
  };

  const deepFilter = (items) => {
    return items
      .map(item => {
        const children = Array.isArray(item.children) ? deepFilter(item.children) : undefined;
        return { ...item, children };
      })
      .filter(item => isModuleOn(item.module) && hasPermission(item.permission) && (
        !item.children || item.children.length > 0
      ));
  };

  return deepFilter(Array.isArray(menuItems) ? menuItems : []);
};

/**
 * 过滤菜单项基于权限
 * @param {Array} menuItems - 菜单项数组
 * @param {Function} checkPermission - 权限检查函数
 * @param {Function} isAdmin - 管理员检查函数
 * @returns {Array} 过滤后的菜单项
 */
export const filterMenuItemsByPermission = (menuItems, checkPermission, isAdmin) => {
  return menuItems.filter(item => {
    if (!item.permission) return true;
    return checkPermission(item.permission) || isAdmin();
  });
};

/**
 * 生成面包屑导航
 * @param {string} pathname - 当前路径
 * @param {Array} menuItems - 菜单项数组
 * @returns {Array} 面包屑数组
 */
export const generateBreadcrumbs = (pathname, menuItems) => {
  const breadcrumbs = [];
  const pathSegments = pathname.split('/').filter(Boolean);
  
  let currentPath = '';
  pathSegments.forEach(segment => {
    currentPath += `/${segment}`;
    const menuItem = menuItems.find(item => item.path === currentPath);
    if (menuItem) {
      breadcrumbs.push({
        text: menuItem.text,
        path: currentPath
      });
    }
  });
  
  return breadcrumbs;
};

/**
 * 获取菜单项的显示文本（支持国际化）
 * @param {Object} menuItem - 菜单项
 * @param {Function} translate - 翻译函数
 * @returns {string} 显示文本
 */
export const getMenuItemText = (menuItem, translate) => {
  if (menuItem.translationKey) {
    return translate(menuItem.translationKey);
  }
  return menuItem.text;
};

/**
 * 获取菜单项的描述文本（支持国际化）
 * @param {Object} menuItem - 菜单项
 * @param {Function} translate - 翻译函数
 * @returns {string} 描述文本
 */
export const getMenuItemDescription = (menuItem, translate) => {
  if (menuItem.descriptionKey) {
    return translate(menuItem.descriptionKey);
  }
  return menuItem.description;
};

/**
 * 处理移动端导航
 * @param {Function} navigate - 导航函数
 * @param {string} path - 目标路径
 * @param {boolean} isMobile - 是否移动端
 * @param {Function} closeDrawer - 关闭抽屉函数
 */
export const handleMobileNavigation = (navigate, path, isMobile, closeDrawer) => {
  navigate(path);
  if (isMobile && closeDrawer) {
    closeDrawer();
  }
};

/**
 * 获取通知徽章数量显示文本
 * @param {number} count - 通知数量
 * @returns {string|number} 显示文本
 */
export const getNotificationBadgeText = (count) => {
  if (count > 99) return '99+';
  if (count > 0) return count;
  return 0;
};