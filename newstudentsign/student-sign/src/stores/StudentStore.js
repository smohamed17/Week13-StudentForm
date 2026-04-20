import { defineStore } from 'pinia' // importing the store from pinia and defining it in this JavaScript code.
import { ref, computed } from 'vue' // we are importing both ref and computed from vue.

export const useStudentStore = defineStore('students', () => {
    const studentList = ref([
        { name: 'Spark A. ', starID: 'Ahdw3322', present: false  }, // these two data are just placeholders for this project.
        { name: 'Anthony A. ', starID: '4j34h3s', present: false  },
    ]) // this will provide the user with array about the student list that we're exporting.


    const mostRecentStudent = ref({}) // this will include the most recent student that you have typed in.

    function addNewStudent(student) {
        studentList.value.push(student) // if the user types in a new student. it will allow the student to be added to the list.
    }

    function deleteStudent(studentToDelete) {
        studentList.value = studentList.value.filter( (student) => {
            return studentToDelete != student // this will allow the user to return, and delete the student from the forms.
        })
        mostRecentStudent.value = {} // the message won't appear when the student has been deleted. 
    }

    function arriveOrLeft(student) {
        mostRecentStudent.value = student // this is for the Present and not Present button.
    }

    const studentCount = computed(() => {
        return studentList.value.length // this is a computed properties that reps how many student there are in the list.
    })

    const sortedStudents = computed(() => {
        return studentList.value.toSorted(( s1,s2 ) => {
            return s1.name.localeCompare(s2.name) // this is sorting out the students based on availability using the computed properties.
        } ) // putting things into sorted order.
    })

    return {
        // reactive data that we'll be returning.
        studentList, // You'll need to return the value from any const being used.
        mostRecentStudent,

        // functions to return.
        addNewStudent, // this will allow the user to add students one at a time.
        deleteStudent, // this will be imported to the table's section.
        arriveOrLeft, // this will track on the most recent student in the table.
        // computed properties returning to the webpage.
        studentCount, // it will provide how many student there are in this form.
        sortedStudents, // this is just sorting out the students from

    }

})