---
title: Cấu trúc dữ liệu LCRS- những vấn đề nhập môn
date: 2026-04-28
tags: ["CP"]
comments: true
---

Thời gian mình làm đồ án (là chương trình "quản lý gia phả"), mình đã học được một cấu trúc dữ liệu khá mới mẻ và có ý nghĩa khá lớn với đề tài của mình. Sau đây mình xin giới thiệu nó cho mọi người.

## Đặt vấn đề

Hãy tưởng tượng bạn đang xây dựng một hệ thống quản lý gia phả: mỗi người là một nút trong cây, và từ mỗi nút đó có thể tỏa ra một số lượng con bất kỳ - có thể là $0$, $1$, $2$, hay thậm chí hàng chục người con.

Đây chính là một ví dụ điển hình của cây *tổng quát*, nơi số lượng nhánh không bị giới hạn như cây nhị phân. Nghe thì đơn giản, nhưng ngay khi bắt tay vào hiện thực hóa bằng C++, bạn sẽ gặp một câu hỏi khó trả lời: làm thế nào để lưu danh sách các con của mỗi nút một cách hiệu quả (nghĩa là, tốn kém ít nhất cả về thời gian và bộ nhớ)?

![](https://img.freepik.com/free-vector/diagram-showing-three-generation-family-tree_1308-54395.jpg)

### Cách tiếp cận ngây thơ

Một cách tiếp cận ngây thơ là dùng mảng cố định, ví dụ mỗi người có tối đa 10 người con. Nhưng rõ ràng điều này dẫn đến lãng phí bộ nhớ, vì đa số các nút sẽ không dùng hết 10 ô đó.

Có người chuyển sang dùng vector. Ừ thì vấn đề linh hoạt được cải thiện, nhưng lại phát sinh chi phí cấp phát động và những phức tạp khi làm việc với con trỏ cấp thấp, đặc biệt trong các bài toán yêu cầu kiểm soát bộ nhớ chặt chẽ hoặc tối ưu hiệu năng.

Chính vì những mâu thuẫn trên, chúng ta cần một cách biểu diễn cây tổng quát “tinh gọn” hơn.

Và đó là khi cây LCRS bước vào câu chuyện.

## Bản chất
Cây LCRS (viết tắt của **L**eft **C**hild - **R**ight **S**ibling) là một cấu trúc dữ liệu dùng để biểu diễn cây tổng quát bằng cách chuyển đổi nó thành cây nhị phân. Cấu trúc này tối ưu hóa không gian lưu trữ bằng cách chỉ lưu hai con trỏ trên mỗi nút: con trái nhất (left child) và anh em bên phải liền kề (right sibling).

Ở cây LCRS, mỗi nút chỉ cần giữ đúng hai liên kết quan trọng nhất. Cụ thể, thay vì lưu cả một danh sách con, mỗi nút chỉ cần:
- `firstChild`: trỏ đến người con đầu tiên (con trưởng/con cả/anh hai/chị hai/...)
- `nextSibling`: trỏ đến người anh/em kế tiếp trong cùng một thế hệ.

Kỳ diệu thay, ta đã biến một cấu trúc cây tổng quát phức tạp thành một dạng gần giống cây nhị phân - mỗi nút chỉ còn tối đa hai con trỏ.

![image](https://i.ibb.co/xS66KtTW/lcrs.png)

Điểm thú vị của LCRS nằm ở cách nó "biến hình" cây. Nếu bạn tưởng tượng một nút có nhiều con xếp theo hàng ngang, thì trong LCRS:
- Nhánh đi xuống chính là `firstChild`
- Nhánh đi ngang chính là `nextSibling`

Kết quả là, một cây tổng quát ban đầu sẽ được "xoay" lại thành một cấu trúc mà mỗi nút chỉ cần nhìn xuống con đầu tiên và nhìn sang phải để thấy các anh em của nó.

Điều này giúp LCRS vừa tiết kiệm bộ nhớ, vừa giữ được đầy đủ thông tin cấu trúc của cây ban đầu.

## Cài đặt trong C
### Dùng con trỏ
::: tip
Đây là cách mình áp dụng LCRS trong đồ án quản lý gia phả của mình.
:::


::: details Dùng con trỏ
```c:line-numbers
struct Node {
    char name[50];
    struct Node *firstChild;
    struct Node *nextSibling;
};

// Hàm tạo nút mới
struct Node* newNode(char* name) {
    struct Node* node = (struct Node*)malloc(sizeof(struct Node));
    strcpy(node->name, name);
    node->firstChild = node->nextSibling = NULL;
    return node;
}

// Thêm con vào nút cha
void addChild(struct Node* parent, char* childName) {
    
    // step 1: Tạo node mới
    struct Node* child = newNode(childName);
    
    // kiểm tra điều kiện: nếu cha chưa có con đầu
    if (parent->firstChild == NULL) {
        
        // gán node Child là con đầu của parent
        parent->firstChild = child;
    } else { // nếu cha đã có con đầu thì gán nó là em kế tiếp của child
        struct Node* temp = parent->firstChild; // tạo node tạm là con đầu của cha
        while (temp->nextSibling != NULL)
            temp = temp->nextSibling;
        temp->nextSibling = child; // nối node con vào cuối danh sách 
    }
}
```
:::


### Dùng mảng

::: details Dùng mảng
```c:line-numbers
#include <stdio.h>
#include <string.h>

#define MAXN 1000

struct Node {
    char name[50];
    int firstChild;
    int nextSibling; 
};

struct Node nodes[MAXN];
int nodeCount = 0;

int newNode(char* name) {
    strcpy(nodes[nodeCount].name, name);
    nodes[nodeCount].firstChild = -1;
    nodes[nodeCount].nextSibling = -1;
    return nodeCount++;
}

void addChild(int parent, char* childName) {
    
    int child = newNode(childName);
    
    if (nodes[parent].firstChild == -1) {
        nodes[parent].firstChild = child;
    } else {
        int temp = nodes[parent].firstChild;
        
        while (nodes[temp].nextSibling != -1) {
            temp = nodes[temp].nextSibling;
        }
        
        nodes[temp].nextSibling = child;
    }
}
```
:::

## Ưu điểm và nhược điểm của LCRS
Như bất kỳ cấu trúc dữ liệu nào khác, LCRS cũng có các ưu điểm và nhược điểm nhất định. Nhiệm vụ của người dùng là tận dung ưu điểm, hạn chế thấp nhất nhược điểm trong các bài toán cụ thể:

### Ưu điểm
LCRS có một số ưu điểm như sau:
- Thứ nhất, việc mỗi nút chỉ lưu giữ con đầu tiên và em kế tiếp sẽ tối ưu bộ nhớ. So với biểu diễn kiểu "danh sách con", LCRS không cần cấp phát mảng động cho mỗi nút. Điều này đặc biệt hữu ích khi số lượng con của mỗi node không cố định, cây thưa hoặc phân bố không đều.
- Thứ hai, nó "thống nhất" với cây nhị phân. Vì vậy ta có thể áp dụng trực tiếp các thuật toán của cây nhị phân lên cấu trúc này (gồm duyệt cây (DFS, preorder, postorder), đệ quy đơn giản, ...)
- Thứ ba, nó linh hoạt. Nó biểu diễn được cây có số con bất kỳ, không cần biết trước số lượng con tối đa.
- Thứ tư, nó thuận lợi cho một số thao tác. Ví dụ với thao tác thêm `child`, chỉ cần nối vào danh sách `sibling` hoặc duyệt toàn bộ cây có thể làm bằng kỹ thuật giống cây nhị phân.

### Khuyết điểm
Bên cạnh đó, nó cũng có những khuyết điểm như sau:
- Thứ nhất, để truy cập đến đứa con thứ $k$ của một nút cha, bạn phải duyệt qua danh sách liên kết các anh em từ con trưởng đến vị trí thứ $k$. Độ phức tạp là $O(k)$, trong khi cây tổng quát dùng mảng chỉ mất $O(1)$.
- Thứ hai, mặc định LCRS chỉ trỏ xuống con hoặc trỏ sang em. Việc tìm "cha" của một nút bất kỳ rất tốn kém (phải duyệt từ gốc hoặc thêm con trỏ parent). Điều này làm cho các thuật toán như tìm tổ tiên chung (LCA) cần được cài đặt khéo léo hơn.
- Thứ ba, vì các nút anh em được liên kết qua con trỏ, chúng có thể nằm rải rác ở các vị trí khác nhau trong bộ nhớ Heap. Điều này làm tăng tỷ lệ Cache Miss so với việc lưu các con trong một mảng liên tiếp.
- Cuối cùng, việc xóa một nút yêu cầu bẻ lại các liên kết nextSibling của nút đứng trước nó, đòi hỏi xử lý con trỏ cực kỳ cẩn thận để tránh làm gãy toàn bộ nhánh cây bên dưới.