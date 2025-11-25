import React, { useState, useEffect } from 'react';
import {
    Dialog, AppBar, Toolbar, IconButton, Typography, Button,
    Box, TextField, MenuItem, Grid, InputAdornment, Paper,
    List, ListItem, ListItemText, ListItemSecondaryAction, Divider, Collapse
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { storageService } from '../services/storage';
import { v4 as uuidv4 } from 'uuid';

// 预定义选项
const TEAMS = ['金爱雪+金荣静', '金爱雪+金顺云'];
const PROJECTS = ['检查', '洗牙', '手术', '正畸'];
const PAYMENT_METHODS = ['现金', '银行卡', '医保', '微信', '支付宝'];

/**
 * 数据录入全屏弹窗组件
 * 支持新增、编辑和账单记录
 */
export default function DataEntryDialog({ open, onClose, initialData }) {
    const [formData, setFormData] = useState({
        date: new Date(),
        name: '',
        gender: '',
        contact: '',
        address: '',
        paymentMethod: '',
        team: '',
        driver: '',
        project: '',
        receivable: '',
        received: 0,
        arrears: 0,
        cleaning: '',
        sandblasting: '',
        payments: [] // 支付记录数组 { id, date, amount, method }
    });

    const [isCustomTeam, setIsCustomTeam] = useState(false);

    // 支付表单状态
    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const [newPayment, setNewPayment] = useState({
        amount: '',
        date: new Date(),
        method: '微信'
    });

    // 打开时初始化数据
    useEffect(() => {
        if (open) {
            if (initialData) {
                // 处理已有数据
                let payments = initialData.payments || [];

                // 兼容旧数据：如果有实收金额但没有支付记录，创建一个初始记录
                if (payments.length === 0 && Number(initialData.received) > 0) {
                    payments = [{
                        id: uuidv4(),
                        date: new Date(initialData.date),
                        amount: Number(initialData.received),
                        method: initialData.paymentMethod || '未知'
                    }];
                }

                setFormData({
                    ...initialData,
                    date: new Date(initialData.date || new Date()),
                    gender: initialData.gender || '',
                    contact: initialData.contact || '',
                    address: initialData.address || '',
                    paymentMethod: initialData.paymentMethod || '',
                    team: initialData.team || '',
                    project: initialData.project || '',
                    receivable: initialData.receivable || '',
                    received: initialData.received || 0,
                    arrears: initialData.arrears || 0,
                    payments: payments
                });
                setIsCustomTeam(!TEAMS.includes(initialData.team) && !!initialData.team);
            } else {
                // 新增模式
                setFormData({
                    date: new Date(),
                    name: '',
                    gender: '',
                    contact: '',
                    address: '',
                    paymentMethod: '',
                    team: '',
                    driver: '',
                    project: '',
                    receivable: '',
                    received: 0,
                    arrears: 0,
                    cleaning: '',
                    sandblasting: '',
                    payments: []
                });
                setIsCustomTeam(false);
            }
            setShowPaymentForm(false);
            setNewPayment({ amount: '', date: new Date(), method: '微信' });
        }
    }, [open, initialData]);

    // 自动计算实收和欠费
    useEffect(() => {
        const rec = Number(formData.receivable) || 0;
        // 实收金额 = 所有支付记录之和
        const totalPaid = formData.payments.reduce((sum, p) => sum + Number(p.amount), 0);

        setFormData(prev => ({
            ...prev,
            received: totalPaid,
            arrears: rec - totalPaid
        }));
    }, [formData.receivable, formData.payments]);

    const handleChange = (field) => (event) => {
        setFormData({ ...formData, [field]: event.target.value });
    };

    const handleDateChange = (newDate) => {
        setFormData({ ...formData, date: newDate });
    };

    // 添加支付记录
    const handleAddPayment = () => {
        if (!newPayment.amount || Number(newPayment.amount) <= 0) {
            alert('请输入有效的金额');
            return;
        }

        const payment = {
            id: uuidv4(),
            date: newPayment.date,
            amount: Number(newPayment.amount),
            method: newPayment.method
        };

        setFormData(prev => ({
            ...prev,
            payments: [...prev.payments, payment],
            // 更新最近一次的支付方式为当前方式
            paymentMethod: payment.method
        }));

        setNewPayment({ amount: '', date: new Date(), method: '微信' });
        setShowPaymentForm(false);
    };

    // 删除支付记录
    const handleDeletePayment = (id) => {
        if (confirm('确定删除这条支付记录吗？')) {
            setFormData(prev => ({
                ...prev,
                payments: prev.payments.filter(p => p.id !== id)
            }));
        }
    };

    const handleSave = async () => {
        if (!formData.name) {
            alert('姓名不能为空');
            return;
        }
        await storageService.saveRecord(formData);
        onClose();
    };

    return (
        <Dialog fullScreen open={open} onClose={onClose}>
            <AppBar sx={{ position: 'relative' }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" onClick={onClose} aria-label="close">
                        <CloseIcon />
                    </IconButton>
                    <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                        {initialData && initialData.id ? '编辑记录 & 账单' : '新增记录'}
                    </Typography>
                    <Button autoFocus color="inherit" onClick={handleSave}>
                        保存
                    </Button>
                </Toolbar>
            </AppBar>
            <Box sx={{ p: 3, pb: 10 }}>
                <Grid container spacing={3}>
                    {/* 基本信息 */}
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" color="primary" sx={{ mb: 1 }}>基本信息</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <DatePicker
                                    label="日期"
                                    value={formData.date}
                                    onChange={handleDateChange}
                                    slotProps={{ textField: { fullWidth: true } }}
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField fullWidth label="客户姓名" value={formData.name} onChange={handleChange('name')} />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField select fullWidth label="性别" value={formData.gender} onChange={handleChange('gender')}>
                                    <MenuItem value="男">男</MenuItem>
                                    <MenuItem value="女">女</MenuItem>
                                </TextField>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField fullWidth label="联系方式" value={formData.contact} onChange={handleChange('contact')} />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField fullWidth label="地址" value={formData.address} onChange={handleChange('address')} />
                            </Grid>
                        </Grid>
                    </Grid>

                    <Grid item xs={12}><Divider /></Grid>

                    {/* 业务信息 */}
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" color="primary" sx={{ mb: 1 }}>业务信息</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={6}>
                                <TextField select fullWidth label="业务项目" value={formData.project} onChange={handleChange('project')}>
                                    {PROJECTS.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
                                </TextField>
                            </Grid>
                            <Grid item xs={6}>
                                <TextField
                                    select
                                    fullWidth
                                    label="团队"
                                    value={isCustomTeam ? '其他' : formData.team}
                                    onChange={(e) => {
                                        if (e.target.value === '其他') {
                                            setIsCustomTeam(true);
                                            setFormData({ ...formData, team: '' });
                                        } else {
                                            setIsCustomTeam(false);
                                            setFormData({ ...formData, team: e.target.value });
                                        }
                                    }}
                                >
                                    {TEAMS.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
                                    <MenuItem value="其他">其他</MenuItem>
                                </TextField>
                                {isCustomTeam && (
                                    <TextField
                                        fullWidth
                                        sx={{ mt: 1 }}
                                        label="请输入团队名称"
                                        value={formData.team}
                                        onChange={handleChange('team')}
                                    />
                                )}
                            </Grid>
                        </Grid>
                    </Grid>

                    <Grid item xs={12}><Divider /></Grid>

                    {/* 财务信息 */}
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" color="primary" sx={{ mb: 1 }}>财务结算</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="应收总额"
                                    type="number"
                                    value={formData.receivable}
                                    onChange={handleChange('receivable')}
                                    InputProps={{ startAdornment: <InputAdornment position="start">¥</InputAdornment> }}
                                />
                            </Grid>

                            {/* 支付历史列表 */}
                            <Grid item xs={12}>
                                <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="body2" fontWeight="bold">支付记录 (实收: ¥{formData.received})</Typography>
                                        <Button
                                            size="small"
                                            startIcon={showPaymentForm ? <ExpandLessIcon /> : <AddIcon />}
                                            onClick={() => setShowPaymentForm(!showPaymentForm)}
                                        >
                                            {showPaymentForm ? '取消' : '添加收款'}
                                        </Button>
                                    </Box>

                                    {/* 添加收款表单 */}
                                    <Collapse in={showPaymentForm}>
                                        <Box sx={{ p: 2, mb: 2, bgcolor: 'white', borderRadius: 1, border: '1px solid #ddd' }}>
                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <TextField
                                                        label="金额"
                                                        type="number"
                                                        size="small"
                                                        fullWidth
                                                        value={newPayment.amount}
                                                        onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                                                    />
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <TextField
                                                        select
                                                        label="方式"
                                                        size="small"
                                                        fullWidth
                                                        value={newPayment.method}
                                                        onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value })}
                                                    >
                                                        {PAYMENT_METHODS.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
                                                    </TextField>
                                                </Grid>
                                                <Grid item xs={12}>
                                                    <DatePicker
                                                        label="收款日期"
                                                        value={newPayment.date}
                                                        onChange={(d) => setNewPayment({ ...newPayment, date: d })}
                                                        slotProps={{ textField: { size: 'small', fullWidth: true } }}
                                                    />
                                                </Grid>
                                                <Grid item xs={12}>
                                                    <Button fullWidth variant="contained" onClick={handleAddPayment}>确认添加</Button>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </Collapse>

                                    {/* 列表 */}
                                    <List dense sx={{ bgcolor: 'white', borderRadius: 1 }}>
                                        {formData.payments.length === 0 && (
                                            <ListItem><ListItemText secondary="暂无支付记录" /></ListItem>
                                        )}
                                        {formData.payments.map((p) => (
                                            <React.Fragment key={p.id}>
                                                <ListItem>
                                                    <ListItemText
                                                        primary={`¥${p.amount} - ${p.method}`}
                                                        secondary={new Date(p.date).toLocaleDateString()}
                                                    />
                                                    <ListItemSecondaryAction>
                                                        <IconButton edge="end" size="small" onClick={() => handleDeletePayment(p.id)}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </ListItemSecondaryAction>
                                                </ListItem>
                                                <Divider component="li" />
                                            </React.Fragment>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="剩余欠费"
                                    value={formData.arrears}
                                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start">¥</InputAdornment> }}
                                    error={formData.arrears > 0}
                                    helperText={formData.arrears > 0 ? "该客户仍有欠款" : "已结清"}
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </Dialog>
    );
}
