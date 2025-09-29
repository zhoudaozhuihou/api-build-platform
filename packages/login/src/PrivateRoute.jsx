import React from 'react';
import { useSelector } from 'react-redux';
import { Route, Redirect, useLocation } from 'react-router-dom';
import { selectIsAuthenticated } from '@api-build-example/state-management';

/**
 * 受保护的路由组件，只有登录后才能访问
 * @param {Object} props - 组件属性
 * @param {React.Component} props.component - 要渲染的组件
 * @param {Array} props.roles - 允许访问的角色数组（可选）
 * @param {String} props.redirectPath - 未登录时重定向的路径，默认为'/login'
 * @param {Object} props.rest - 其他路由属性
 */
const PrivateRoute = ({ component: Component, roles, redirectPath = '/login', ...rest }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector((state) => state.user.currentUser);
  const location = useLocation();

  // 检查用户角色是否匹配（如果提供了roles参数）
  const hasRequiredRole = () => {
    // 如果没有指定角色要求，所有登录用户都可以访问
    if (!roles || !roles.length) {
      return true;
    }
    
    // 如果用户未登录或没有角色信息，返回false
    if (!currentUser || !currentUser.roles) {
      return false;
    }
    
    // 检查用户角色是否与要求的角色匹配
    return roles.some(role => currentUser.roles.includes(role));
  };

  return (
    <Route
      {...rest}
      render={(props) => {
        // 如果未登录，重定向到登录页面
        if (!isAuthenticated) {
          return (
            <Redirect
              to={{
                pathname: redirectPath,
                state: { from: location }
              }}
            />
          );
        }

        // 如果用户已登录但角色不匹配，重定向到未授权页面或首页
        if (roles && roles.length && !hasRequiredRole()) {
          return (
            <Redirect
              to={{
                pathname: '/unauthorized',
                state: { from: location }
              }}
            />
          );
        }

        // 用户已登录且符合访问要求，渲染组件
        return <Component {...props} />;
      }}
    />
  );
};

export default PrivateRoute;