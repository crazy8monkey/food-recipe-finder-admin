import Box from '@mui/material/Box';

interface CustomTabPanelProperties {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = ({ children, value, index }: CustomTabPanelProperties) => {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3, typography: 'body1' }}>{children}</Box>}
    </div>
  );
}

export default CustomTabPanel;
