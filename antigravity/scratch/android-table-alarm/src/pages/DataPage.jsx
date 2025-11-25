import React, { useState, useEffect } from 'react';
import {
    Box, Fab, Typography, Card, CardContent, Grid, Chip,
    IconButton, TextField, ToggleButton, ToggleButtonGroup,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button,
    InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import DeleteIcon from '@mui/icons-material/Delete';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { storageService } from '../services/storage';
import DataEntryDialog from '../components/DataEntryDialog';
import zhCN from 'date-fns/locale/zh-CN'; // 引入中文语言包
import { useLocation, useNavigate } from 'react-router-dom';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import * as XLSX from 'xlsx';

/**
 * 数据页面组件
 * 展示数据列表/表格，提供筛选和删除功能
 */
export default function DataPage() {
    const [viewMode, setViewMode] = useState('list'); // 'list' 或 'table'
    const [records, setRecords] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null); // 当前编辑的记录
    const [filterDateStart, setFilterDateStart] = useState(null);
    const [filterDateEnd, setFilterDateEnd] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const location = useLocation();
    const navigate = useNavigate();

    // 加载数据
    const loadData = async () => {
        const all = await storageService.getAllRecords();
        setRecords(all);
    };

    useEffect(() => {
        loadData();
    }, []);

    // 监听路由参数，如果有从通讯录传来的数据，自动打开弹窗
    useEffect(() => {
        if (location.state?.newRecordFromContact) {
            const contact = location.state.newRecordFromContact;
            setEditingRecord({
                name: contact.name,
                contact: contact.phone,
                // 其他字段保持默认
            });
            setOpenDialog(true);
            // 清除 state 防止刷新重复触发
            navigate(location.pathname, { replace: true });
        }
    }, [location, navigate]);

    // 删除记录
    const handleDelete = async (id) => {
        if (confirm('确定要删除这条记录吗？')) {
            await storageService.deleteRecord(id);
            loadData();
        }
    };

    // 编辑记录
    const handleEdit = (record) => {
        setEditingRecord(record);
        setOpenDialog(true);
    };

    // 新增记录
    const handleAdd = () => {
        setEditingRecord(null);
        setOpenDialog(true);
    };

    // 导出 Excel
    const handleExportExcel = async () => {
        try {
            const ws = XLSX.utils.json_to_sheet(records);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Report");
            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });

            const fileName = `report_${new Date().toISOString().split('T')[0]}.xlsx`;
            await Filesystem.writeFile({
                path: `AndroidTableAlarm/${fileName}`,
                data: wbout,
                directory: Directory.Documents
            });
            alert(`导出成功！文件保存至 Documents/AndroidTableAlarm/${fileName}`);
        } catch (e) {
            console.error(e);
            alert('导出失败: ' + e.message);
        }
    };

    // 导入 Excel (简单模拟选择文件，实际需调用文件选择器)
    // 由于 Capacitor 核心没有文件选择器，这里我们假设读取固定文件 'import.xlsx' 用于演示，
    // 或者提示用户将文件放入指定目录。
    // 为了更好的体验，通常需要 @capacitor/file-picker，但为了简化依赖，
    // 我们这里做一个“从 Documents/AndroidTableAlarm/import.xlsx 导入”的功能。
    const handleImportExcel = async () => {
        try {
            const fileName = 'import.xlsx';
            const contents = await Filesystem.readFile({
                path: `AndroidTableAlarm/${fileName}`,
                directory: Directory.Documents
            });

            const wb = XLSX.read(contents.data, { type: 'base64' });
            const wsname = wb.SheetNames[0];
            const ws = wb.Sheets[wsname];
            const data = XLSX.utils.sheet_to_json(ws);

            if (data && data.length > 0) {
                for (const row of data) {
                    await storageService.saveRecord({
                        ...row,
                        date: new Date() // 简单处理日期
                    });
                }
                loadData();
                alert(`成功导入 ${data.length} 条记录`);
            } else {
                alert('文件中没有数据');
            }
        } catch (e) {
            console.error(e);
            alert('导入失败。请确保 "Documents/AndroidTableAlarm/import.xlsx" 文件存在。');
        }
    };

    // 筛选逻辑
    const filteredRecords = records.filter(r => {
        // 日期筛选
        if (filterDateStart) {
            if (new Date(r.date) < filterDateStart) return false;
        }
        if (filterDateEnd) {
            if (new Date(r.date) > filterDateEnd) return false;
        }

        // 搜索筛选
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            const matchName = r.name?.toLowerCase().includes(lowerTerm);
            const matchAddress = r.address?.toLowerCase().includes(lowerTerm);
            const matchTeam = r.team?.toLowerCase().includes(lowerTerm);
            const matchProject = r.project?.toLowerCase().includes(lowerTerm);

            if (!matchName && !matchAddress && !matchTeam && !matchProject) return false;
        }

        return true;
    });

    // 计算总计
    const totals = filteredRecords.reduce((acc, curr) => ({
        receivable: acc.receivable + (Number(curr.receivable) || 0),
        received: acc.received + (Number(curr.received) || 0),
        arrears: acc.arrears + (Number(curr.arrears) || 0),
    }), { receivable: 0, received: 0, arrears: 0 });

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={zhCN}>
            <Box sx={{ p: 2, pb: 10 }}>
                {/* 头部控制区：日期筛选和视图切换 */}
                <Box sx={{ mb: 2, display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                    <DatePicker
                        label="开始日期"
                        value={filterDateStart}
                        onChange={setFilterDateStart}
                        slotProps={{ textField: { size: 'small', sx: { width: 150 } } }}
                    />
                    <DatePicker
                        label="结束日期"
                        value={filterDateEnd}
                        onChange={setFilterDateEnd}
                        slotProps={{ textField: { size: 'small', sx: { width: 150 } } }}
                    />
                    <TextField
                        label="搜索"
                        size="small"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ width: 200 }}
                    />
                    <Box sx={{ flexGrow: 1 }} />
                    <Button startIcon={<FileDownloadIcon />} onClick={handleExportExcel} size="small">导出</Button>
                    <Button startIcon={<FileUploadIcon />} onClick={handleImportExcel} size="small">导入</Button>
                    <ToggleButtonGroup
                        value={viewMode}
                        exclusive
                        onChange={(e, newMode) => newMode && setViewMode(newMode)}
                        size="small"
                        sx={{ ml: 1 }}
                    >
                        <ToggleButton value="list"><ViewListIcon /></ToggleButton>
                        <ToggleButton value="table"><ViewModuleIcon /></ToggleButton>
                    </ToggleButtonGroup>
                </Box>

                {/* 汇总卡片 */}
                <Paper sx={{ p: 2, mb: 2, bgcolor: '#e3f2fd' }}>
                    <Grid container spacing={2} textAlign="center">
                        <Grid item xs={4}>
                            <Typography variant="caption">总应收</Typography>
                            <Typography variant="h6" color="primary">¥{totals.receivable}</Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography variant="caption">总实收</Typography>
                            <Typography variant="h6" color="success.main">¥{totals.received}</Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography variant="caption">总欠费</Typography>
                            <Typography variant="h6" color="error">¥{totals.arrears}</Typography>
                        </Grid>
                    </Grid>
                </Paper>

                {/* 内容展示区 */}
                {viewMode === 'list' ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {filteredRecords.map(record => (
                            <Card key={record.id}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="subtitle1" fontWeight="bold">{record.name}</Typography>
                                        <Typography variant="body2" color="text.secondary">{new Date(record.date).toLocaleDateString()}</Typography>
                                    </Box>
                                    <Grid container spacing={1}>
                                        <Grid item xs={12}>
                                            <Typography variant="caption" display="block">地址</Typography>
                                            <Typography variant="body2">{record.address || '无'}</Typography>
                                        </Grid>
                                        <Grid item xs={6}>
                                            <Typography variant="caption" display="block">团队</Typography>
                                            <Typography variant="body2">{record.team || '未设置'}</Typography>
                                        </Grid>
                                        <Grid item xs={6}>
                                            <Typography variant="caption" display="block">业务项目</Typography>
                                            <Typography variant="body2">{record.project}</Typography>
                                        </Grid>
                                        <Grid item xs={12} sx={{ mt: 1, pt: 1, borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                                            <Chip label={`欠费: ¥${record.arrears}`} color={record.arrears > 0 ? "error" : "default"} size="small" />
                                            <Box>
                                                <IconButton size="small" onClick={() => handleEdit(record)}><EditIcon /></IconButton>
                                                <IconButton size="small" onClick={() => handleDelete(record.id)}><DeleteIcon /></IconButton>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                ) : (
                    <TableContainer component={Paper}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>日期</TableCell>
                                    <TableCell>姓名</TableCell>
                                    <TableCell>地址</TableCell>
                                    <TableCell>项目</TableCell>
                                    <TableCell>应收</TableCell>
                                    <TableCell>实收</TableCell>
                                    <TableCell>欠费</TableCell>
                                    <TableCell>操作</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRecords.map((row) => (
                                    <TableRow key={row.id}>
                                        <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                                        <TableCell>{row.name}</TableCell>
                                        <TableCell>{row.address}</TableCell>
                                        <TableCell>{row.project}</TableCell>
                                        <TableCell>{row.receivable}</TableCell>
                                        <TableCell>{row.received}</TableCell>
                                        <TableCell sx={{ color: row.arrears > 0 ? 'red' : 'inherit' }}>{row.arrears}</TableCell>
                                        <TableCell>
                                            <IconButton size="small" onClick={() => handleEdit(row)}><EditIcon fontSize="small" /></IconButton>
                                            <IconButton size="small" onClick={() => handleDelete(row.id)}><DeleteIcon fontSize="small" /></IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}

                {/* 悬浮添加按钮 */}
                <Fab color="primary" sx={{ position: 'fixed', bottom: 80, right: 16 }} onClick={handleAdd}>
                    <AddIcon />
                </Fab>

                <DataEntryDialog
                    open={openDialog}
                    initialData={editingRecord}
                    onClose={() => { setOpenDialog(false); loadData(); }}
                />
            </Box>
        </LocalizationProvider>
    );
}
