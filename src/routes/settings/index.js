import './styles.scss'
import React, { useState, useEffect } from 'react';
import { useRecoilValueLoadable, useSetRecoilState } from 'recoil';
import {
    Container,
    Card,
    CardContent,
    TextField,
    Button,
    CardActions,
    Box
} from '@mui/material'


import { settingNutritionListAtom } from '../../state'
import { SettingsService } from '../../services';
import { appMessageState } from '../../state'


const MeasurementInputLine = (
    { 
        name, 
        measurement_type,
        setName,
        setMeasurementType
    } 
) => {
    return (
        <Box className="measurmentInputLine">
            <Box className="inputName">
                <TextField 
                    label="Measurement" 
                    name="name"
                    fullWidth
                    value={name}
                    onChange={(evt) => setName(evt.target.value)}
                    variant="standard"
                />
            </Box>
            <Box className="inputType">
                <TextField 
                    label="Type" 
                    name="type"
                    fullWidth
                    value={measurement_type}
                    onChange={(evt) => setMeasurementType(evt.target.value)}
                    variant="standard"
                />
            </Box>
        </Box>
    )
}

const Settings = () => {

    const currentSettingNutritionListAtom = useRecoilValueLoadable(settingNutritionListAtom);
    const setAppMessage = useSetRecoilState(appMessageState);
    const [nutritionSettingsList, setNutritionSettingsList] = useState([])
    const [name, setName] = useState("")
    const [measurement_type, setMeasurementType] = useState("")

    useEffect(() => {
        if(currentSettingNutritionListAtom.state === "hasValue") {
            setNutritionSettingsList(currentSettingNutritionListAtom.contents)
        }
    }, [currentSettingNutritionListAtom.state, currentSettingNutritionListAtom.contents])

    const saveNutritionSetting = () => {
        SettingsService.Add({name, measurement_type}).then((response) => {
            setAppMessage((oldMessage) => "Nutrition Setting Saved");
            const currentList = [...nutritionSettingsList];
            currentList.push({
                id: response.id,
                name,
                measurement_type
            });
            setNutritionSettingsList(() => [...currentList]);
            setName("");
            setMeasurementType("");
        });
    }

    return (
        <Container>
            <Card>
                <CardContent>
                    Add New Measurement
                    <MeasurementInputLine 
                        name={name}
                        measurement_type={measurement_type}
                        setName={setName}
                        setMeasurementType={setMeasurementType}
                    />
                    {/* <Box className="measurmentInputLine">
                        <Box className="inputName">
                            <TextField 
                                label="Measurement" 
                                name="name"
                                fullWidth
                                value={name}
                                onChange={(evt) => setName(evt.target.value)}
                                variant="standard"
                            />
                        </Box>
                        <Box className="inputType">
                            <TextField 
                                label="Type" 
                                name="type"
                                fullWidth
                                value={measurement_type}
                                onChange={(evt) => setMeasurementType(evt.target.value)}
                                variant="standard"
                            />
                        </Box>
                    </Box> */}
                </CardContent>
                <CardActions>
                    <Button variant="text" onClick={saveNutritionSetting}>Save</Button>
                </CardActions>
            </Card>
            <Box style={{ margin: '20px 10px'}}>
                {nutritionSettingsList.map((nutritionSetting) => 
                    <MeasurementInputLine 
                        name={nutritionSetting.name}
                        measurement_type={nutritionSetting.measurement_type}
                        setName={setName}
                        setMeasurementType={setMeasurementType}
                    />
                )}
            </Box>
            
            
        </Container>
    )
}

export default Settings;