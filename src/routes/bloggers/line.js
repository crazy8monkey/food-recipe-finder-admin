import React, { useState, useEffect } from 'react';
import './styles.scss'
import {
    Box,
    Button,
    TextField,
  } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';

const BloggerLine = (
    {
        index, 
        id, 
        blogger, 
        attribution, 
        updateBlogger, 
        saveIngredients,
        removeBlogger
    }
) => {
    
    return (
        <Box className="ingredientLine">
            <Box sx={{ width: '300px', margin: '0px 10px'}}>
                <TextField 
                    label="Blogger" 
                    name="blogger"
                    fullWidth
                    value={blogger} 
                    onChange={(evt) => updateBlogger(evt, index)}
                    variant="standard"
                />
            </Box>
            <Box sx={{ width: '300px', margin: '0px 10px'}}>
                <TextField 
                    label="Blogger Link" 
                    name="attribution"
                    fullWidth
                    value={attribution} 
                    onChange={(evt) => updateBlogger(evt, index)}
                    variant="standard"
                />  
            </Box>
            <Box>
                <Button variant="text" onClick={() => saveIngredients(index, id, blogger, attribution)}>Save</Button>
            </Box>
            <Box>
                <DeleteIcon  onClick={() => removeBlogger(index, id)} />
            </Box>            
        </Box>
    )
}

export default BloggerLine;