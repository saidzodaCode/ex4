import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  AppBar, Toolbar, Box, Button, Menu, MenuItem, Typography, 
  Container, IconButton, Drawer, List, ListItem, ListItemText, 
  Collapse, Divider, Select, FormControl
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import LanguageIcon from '@mui/icons-material/Language';

import windows from '../components/img/windows.png';
import windows2 from '../components/img/windows2.png';
import { YouTube, LinkedIn, Telegram, EmailOutlined } from '@mui/icons-material';

export default function Layout() {
  const { i18n, t } = useTranslation();
  
  const [anchorElProjects, setAnchorElProjects] = useState(null);
  const [anchorElHouses, setAnchorElHouses] = useState(null);
  const [anchorElAbout, setAnchorElAbout] = useState(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileHousesOpen, setMobileHousesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const handleOpen = (setter) => (e) => setter(e.currentTarget);
  const handleClose = (setter) => () => setter(null);
  const toggleDrawer = (open) => () => setMobileOpen(open);

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  const navLinkStyle = { 
    textDecoration: 'none', 
    color: '#333', 
    fontSize: '14px', 
    fontWeight: 500, 
    textTransform: 'none', 
    display: 'flex', 
    alignItems: 'center', 
    padding: '0 10px' 
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" sx={{ backgroundColor: '#fff', color: '#333', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', padding: { xs: '5px 0', md: '10px 0' } }}>
            
            <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center' }}>
              <img src={windows} alt="Logo" style={{ height: '40px' }} />
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
              <Button onClick={handleOpen(setAnchorElProjects)} sx={navLinkStyle} endIcon={<KeyboardArrowDownIcon />}>
                {t('nav.projects')}
              </Button>
              <Menu anchorEl={anchorElProjects} open={Boolean(anchorElProjects)} onClose={handleClose(setAnchorElProjects)}>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Home">{t('projects.home')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Izumrud">{t('projects.izumrud')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Club">{t('projects.iqclub')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Usadbi">{t('projects.usadbi')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Hill">{t('projects.hill')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElProjects)} component={Link} to="Konstantinovka">{t('projects.konstantinovka')}</MenuItem>
              </Menu>

              <Button onClick={handleOpen(setAnchorElHouses)} sx={navLinkStyle} endIcon={<KeyboardArrowDownIcon />}>
                {t('nav.houses')}
              </Button>
              <Menu anchorEl={anchorElHouses} open={Boolean(anchorElHouses)} onClose={handleClose(setAnchorElHouses)}>
                <MenuItem onClick={handleClose(setAnchorElHouses)} component={Link} to="floor">{t('houses.oneFloor')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElHouses)} component={Link} to="floors">{t('houses.twoFloors')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElHouses)} component={Link} to="townhouses">{t('houses.townhouses')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElHouses)} component={Link} to="all" sx={{ fontWeight: 'bold' }}>{t('houses.all')}</MenuItem>
              </Menu>

              <Button component={Link} to="mortgage" sx={navLinkStyle}>{t('nav.mortgage')}</Button>

              <Button onClick={handleOpen(setAnchorElAbout)} sx={navLinkStyle} endIcon={<KeyboardArrowDownIcon />}>
                {t('nav.about')}
              </Button>
              <Menu anchorEl={anchorElAbout} open={Boolean(anchorElAbout)} onClose={handleClose(setAnchorElAbout)}>
                <MenuItem onClick={handleClose(setAnchorElAbout)} component={Link} to="Team">{t('about.team')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElAbout)} component={Link} to="Media" sx={{ color: '#c49a6c' }}>{t('about.media')}</MenuItem>
                <MenuItem onClick={handleClose(setAnchorElAbout)} component={Link} to="News">{t('about.news')}</MenuItem>
              </Menu>

              <Button component={Link} to="contacts" sx={navLinkStyle}>{t('nav.contacts')}</Button>

              <FormControl variant="standard" sx={{ m: 1, minWidth: 50 }}>
                <Select
                  value={i18n.language}
                  onChange={changeLanguage}
                  sx={{ 
                    fontSize: '14px', 
                    fontWeight: 500, 
                    color: '#333',
                    '&:before, &:after': { display: 'none' }, 
                    '& .MuiSelect-select': { display: 'flex', alignItems: 'center', gap: 0.5 }
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                >
                  <MenuItem value="ru">RU</MenuItem>
                  <MenuItem value="en">EN</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <LocalPhoneIcon sx={{ color: '#c49a6c', fontSize: '20px' }} />
                <Typography sx={{ fontWeight: 'bold', fontSize: '15px' }}>+7 (962) 555-25-25</Typography>
              </Box>
              <Button variant="outlined" sx={{ color: '#333', borderColor: '#333', borderRadius: '8px', textTransform: 'none', '&:hover': { borderColor: '#c49a6c' } }}>
                {t('common.callRequest')}
              </Button>
            </Box>

            <IconButton
              sx={{ display: { xs: 'flex', md: 'none' }, color: '#333' }}
              onClick={toggleDrawer(true)}
            >
              <MenuIcon fontSize="large" />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{ sx: { width: '80%', padding: '20px' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <IconButton onClick={toggleDrawer(false)}><CloseIcon /></IconButton>
        </Box>

        <List>
          <ListItem sx={{ justifyContent: 'space-between' }}>
            <Typography sx={{ fontWeight: 'bold' }}>{t('common.language')}</Typography>
            <Select
              variant="outlined"
              size="small"
              value={i18n.language}
              onChange={changeLanguage}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value="ru">RU</MenuItem>
              <MenuItem value="en">EN</MenuItem>
            </Select>
          </ListItem>
          <Divider sx={{ my: 1 }} />

          <ListItem button onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}>
            <ListItemText primary={t('nav.projects')} primaryTypographyProps={{ fontWeight: 'bold' }} />
            {mobileProjectsOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItem>
          <Collapse in={mobileProjectsOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItem button component={Link} to="/projects/izumrud" onClick={toggleDrawer(false)}><ListItemText primary={t('projects.izumrud')} /></ListItem>
              <ListItem button component={Link} to="/projects/iq-club" onClick={toggleDrawer(false)}><ListItemText primary={t('projects.iqclub')} /></ListItem>
              <ListItem button component={Link} to="/projects/usadbi" onClick={toggleDrawer(false)}><ListItemText primary={t('projects.usadbi')} /></ListItem>
            </List>
          </Collapse>

          <ListItem button onClick={() => setMobileHousesOpen(!mobileHousesOpen)}>
            <ListItemText primary={t('nav.houses')} primaryTypographyProps={{ fontWeight: 'bold' }} />
            {mobileHousesOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItem>
          <Collapse in={mobileHousesOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItem button component={Link} to="/houses/one-floor" onClick={toggleDrawer(false)}><ListItemText primary={t('houses.oneFloor')} /></ListItem>
              <ListItem button component={Link} to="/houses/two-floors" onClick={toggleDrawer(false)}><ListItemText primary={t('houses.twoFloors')} /></ListItem>
              <ListItem button component={Link} to="/houses/all" onClick={toggleDrawer(false)}><ListItemText primary={t('houses.all')} /></ListItem>
            </List>
          </Collapse>

          <ListItem button component={Link} to="/mortgage" onClick={toggleDrawer(false)}>
            <ListItemText primary={t('nav.mortgage')} primaryTypographyProps={{ fontWeight: 'bold' }} />
          </ListItem>

          <ListItem button onClick={() => setMobileAboutOpen(!mobileAboutOpen)}>
            <ListItemText primary={t('nav.about')} primaryTypographyProps={{ fontWeight: 'bold' }} />
            {mobileAboutOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItem>
          <Collapse in={mobileAboutOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItem button component={Link} to="/about/team" onClick={toggleDrawer(false)}><ListItemText primary={t('about.team')} /></ListItem>
              <ListItem button component={Link} to="/about/news" onClick={toggleDrawer(false)}><ListItemText primary={t('about.news')} /></ListItem>
            </List>
          </Collapse>

          <ListItem button component={Link} to="/contacts" onClick={toggleDrawer(false)}>
            <ListItemText primary={t('nav.contacts')} primaryTypographyProps={{ fontWeight: 'bold' }} />
          </ListItem>
        </List>

        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <LocalPhoneIcon sx={{ color: '#c49a6c' }} />
            <Typography sx={{ fontWeight: 'bold' }}>+7 (962) 555-25-25</Typography>
          </Box>
          <Button fullWidth variant="contained" sx={{ bgcolor: '#333', borderRadius: '8px', textTransform: 'none' }}>
            {t('common.callRequest')}
          </Button>
        </Box>
      </Drawer>

      <main><Outlet /></main>

      <footer className="bg-[#323232] text-white py-12 px-6 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-start gap-10 font-sans">
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <h3 className="text-lg md:text-xl uppercase font-bold border-b border-[#634d3a] pb-2 mb-2">{t('nav.about')}</h3>
          <span className="cursor-pointer hover:text-gray-400">{t('footer.main')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('about.team')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('about.media')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('footer.reviews')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('about.news')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('nav.contacts')}</span>
          <span className="text-xs text-gray-400 mt-4 md:mt-10 cursor-pointer">{t('footer.privacy')}</span>
        </div>

        <div className="flex flex-col gap-3 w-full md:w-auto">
          <h3 className="text-lg md:text-xl uppercase font-bold border-b border-[#634d3a] pb-2 mb-2">{t('nav.projects')}</h3>
          <span className="cursor-pointer hover:text-gray-400">{t('projects.izumrud')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('projects.iqclub')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('projects.allProjects')}</span>
        </div>

        <div className="flex flex-col gap-3 w-full md:w-auto">
          <h3 className="text-lg md:text-xl uppercase font-bold border-b border-[#634d3a] pb-2 mb-2">{t('nav.mortgage')}</h3>
          <span className="cursor-pointer hover:text-gray-400">{t('mortgage.loans')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('mortgage.family')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('mortgage.military')}</span>
          <span className="cursor-pointer hover:text-gray-400">{t('mortgage.support')}</span>
        </div>

        <div className="flex flex-col items-center md:items-center gap-6 w-full md:w-auto self-center">
          <img src={windows2} alt="Win Dom Logo" className="w-40 md:w-48 h-auto" />
          <div className="flex gap-3">
            <div className="border border-white p-1 cursor-pointer hover:bg-white hover:text-black transition-all"><YouTube fontSize="small" /></div>
            <div className="border border-white p-1 cursor-pointer hover:bg-white hover:text-black transition-all font-bold px-2 text-sm flex items-center">VK</div>
            <div className="border border-white p-1 cursor-pointer hover:bg-white hover:text-black transition-all"><LinkedIn fontSize="small" /></div>
            <div className="border border-white p-1 cursor-pointer hover:bg-white hover:text-black transition-all"><Telegram fontSize="small" /></div>
          </div>
          <div className="border border-gray-500 p-2 flex items-center gap-3 px-4 cursor-pointer hover:border-white">
            <EmailOutlined fontSize="small" />
            <span className="text-xs md:text-sm">windom.kazan@gmail.com</span>
          </div>
        </div>
      </footer>
    </Box>
  );
}