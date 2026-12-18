import java.util.*;
public class Main 
{   
    static void Spiral(int a[][],int r,int c)
    {
        int left=0;
        int right=c-1;
        while(left<=right)
        {
            //left to right
            for(int i=0;i<=right;i++)
            {
                System.out.print(a[left][i]+" ");
            }
            //top to bottom
            for(int i=left+1;i<=right+1;i++)
            {
                System.out.print(a[i][right]+" ");
            }
            //right to left
            for(int i=right-1;i>=left;i--)
            {
                System.out.print(a[right+1][i]+" ");
            }
            //bottom to top
            for(int i=right;i>=left+1;i--)
            {
                System.out.print(a[i][left]+" ");
            }
        left++;
        right--;
        }
    }

public static void main(String[] args) {
	Scanner sc=new Scanner(System.in);
	int r=sc.nextInt();
	int c=sc.nextInt();
	int a[][]=new int[r][c];
	
	for(int i=0;i<r;i++)
	{
	    for(int j=0;j<c;j++)
	    {
	        a[i][j]=sc.nextInt();
	    }
	}
	System.out.println("Spiral Pattern is:");
	Spiral(a,r,c);
    }
}
