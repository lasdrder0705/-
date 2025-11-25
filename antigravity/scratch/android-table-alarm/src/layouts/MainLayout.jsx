import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import TableChartIcon from '@mui/icons-material/TableChart';
import ContactsIcon from '@mui/icons-material/Contacts';

/**
 * 主布局组件
 * 包含顶部的应用栏和底部的导航栏
 */
export default function MainLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    // 根据当前路径判断激活的标签页
    const getCurrentTab = () => {
        if (location.pathname.includes('/contacts')) return 1;
        return 0;
    };

    const [value, setValue] = React.useState(getCurrentTab());

    React.useEffect(() => {
        setValue(getCurrentTab());
    }, [location]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
            {/* 顶部应用栏 */}
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        爱雪专用牙科软件
                    </Typography>
                </Toolbar>
            </AppBar>

            {/* 主要内容区域 */}
            <Box sx={{ flexGrow: 1, overflow: 'auto', pb: 7 }}>
                <Outlet />
            </Box>

            {/* 底部导航栏 */}
            <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
                <BottomNavigation
                    showLabels
                    value={value}
                    onChange={(event, newValue) => {
                        setValue(newValue);
                        if (newValue === 0) navigate('/data');
                        if (newValue === 1) navigate('/contacts');
                    }}
                >
                    <BottomNavigationAction label="数据报表" icon={<TableChartIcon />} />
                    <BottomNavigationAction label="通讯录 & 闹钟" icon={<ContactsIcon />} />
                </BottomNavigation>
            </Paper>
        </Box>
    );
}
