export const borderThinBlack = {
    top: {style:'thin', color: {argb:'000000'}},
    left: {style:'thin', color: {argb:'000000'}},
    bottom: {style:'thin', color: {argb:'000000'}},
    right: {style:'thin', color: {argb:'000000'}}
}

export const borderMediumTop = {
    top: {style:'medium', color: {argb:'000000'}},
    left: {style:'thin', color: {argb:'000000'}},
    bottom: {style:'thin', color: {argb:'000000'}},
    right: {style:'thin', color: {argb:'000000'}}
}
export const borderMediumBottom = {
    top: {style:'thin', color: {argb:'000000'}},
    left: {style:'thin', color: {argb:'000000'}},
    bottom: {style:'medium', color: {argb:'000000'}},
    right: {style:'thin', color: {argb:'000000'}}
}
export const borderEndHeader1 = {
    top: {style:'medium', color: {argb:'000000'}},
    left: {style:'medium', color: {argb:'000000'}},
    bottom: {style:'thin', color: {argb:'000000'}},
    right: {style:'medium', color: {argb:'000000'}}
}
export const borderEndHeader2 = {
    top: {style:'thin', color: {argb:'000000'}},
    left: {style:'medium', color: {argb:'000000'}},
    bottom: {style:'medium', color: {argb:'000000'}},
    right: {style:'medium', color: {argb:'000000'}}
}
export const borderEnd = {
    top: {style:'thin', color: {argb:'000000'}}
}
export const alignMiddleCenter = {vertical: 'middle', horizontal: 'center'}
export const alignMiddleLeft = {vertical: 'middle', horizontal: 'left'}
export const alignMiddleLeftWrap = {vertical: 'middle', horizontal: 'left', wrapText: true }
export const alignMiddleRight = {vertical: 'middle', horizontal: 'right'}
export const fontMerioBold = { name: 'Meiryo UI', size: 11, bold: false }
export const fontMerio = { name: 'Meiryo UI', size: 11 }
export const fontCalibri = { name: 'Calibri', size: 11, bold: false }


export const fillYellow = {
    type: 'pattern',
    pattern: 'solid',
    fgColor:{argb:'FDFDAE'},
    bgColor:{argb:'000000'}
}
export const fillBlue= {
    type: 'pattern',
    pattern: 'solid',
    fgColor:{argb:'b7e3ff'},
    bgColor:{argb:'000000'}
}
export const greenbackground = {
    type: 'pattern',
    pattern: 'solid',
    fgColor:{argb:'92d050'},
    bgColor:{argb:'000000'}
}

export const sequencebackground = {
    type: 'pattern',
    pattern: 'solid',
    fgColor:{argb:'bfbfbf'},
    bgColor:{argb:'000000'}
}
export const backgroundForSkillInput = {
    type: 'pattern',
    pattern: 'solid',
    fgColor:{argb:'b4c6e7'},
    bgColor:{argb:'000000'}
}



export function formatDateForExcel(date){
    if(date){
        return date.replace(/(\d{4})(\d{2})(\d{2})/g, '$1/$2/$3');
    }
    return "-"
}
