function fileVelidator(filename){
    filename=filename.trim().toLowerCase();
    if(filename.starstwith("student_") && filename.endswith("pdf")){
        return;"valid file"
    }
    return; "invalid file"
}
console.log(fileVelidator("STUDENT_ASSIGNMENT.PDF"));