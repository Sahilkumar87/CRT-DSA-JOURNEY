public class demo {
    public static void main(String[] args) {
        
        matrix();
        
    }


    public static void matrix(int arr[][3], int row){
        for(int i = 0; i<row; i++){
            for(int j = 0; j<3; j++){
                System.out.print(arr[i][j]);
            }
            System.out.println();
        }

    }
    
}
